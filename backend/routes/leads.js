const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const Business = require('../models/Business');
const auth = require('../middleware/auth');

// Get all leads for current user's business
router.get('/', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) return res.json([]);

    const leads = await Lead.find({ business: business._id }).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update lead status
router.patch('/:id', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, business: business._id },
      { status: req.body.status },
      { new: true }
    );
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete lead
router.delete('/:id', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    await Lead.findOneAndDelete({ _id: req.params.id, business: business._id });
    res.json({ message: 'Lead deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
