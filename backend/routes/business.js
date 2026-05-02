const express = require('express');
const router = express.Router();
const { nanoid } = require('nanoid');
const Business = require('../models/Business');
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

// Get current user's business
router.get('/me', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    res.json(business);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create business
router.post('/', auth, async (req, res) => {
  try {
    const existing = await Business.findOne({ owner: req.user._id });
    if (existing) return res.status(400).json({ message: 'Business already exists' });

    const slug = req.body.slug
      ? req.body.slug.toLowerCase().replace(/\s+/g, '-')
      : `${req.body.name.toLowerCase().replace(/\s+/g, '-')}-${nanoid(5)}`;

    const slugTaken = await Business.findOne({ slug });
    if (slugTaken) return res.status(400).json({ message: 'Slug already taken' });

    const business = await Business.create({
      ...req.body,
      slug,
      owner: req.user._id
    });
    res.status(201).json(business);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update business
router.put('/me', auth, async (req, res) => {
  try {
    const business = await Business.findOneAndUpdate(
      { owner: req.user._id },
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!business) return res.status(404).json({ message: 'Business not found' });
    res.json(business);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dashboard stats
router.get('/stats', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) return res.json({ leads: 0, newLeads: 0, converted: 0 });

    const [total, newLeads, converted] = await Promise.all([
      Lead.countDocuments({ business: business._id }),
      Lead.countDocuments({ business: business._id, status: 'new' }),
      Lead.countDocuments({ business: business._id, status: 'converted' })
    ]);
    res.json({ total, newLeads, converted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
