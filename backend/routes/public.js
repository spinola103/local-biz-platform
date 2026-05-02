const express = require('express');
const router = express.Router();
const Business = require('../models/Business');
const Lead = require('../models/Lead');

// Get public business page by slug
router.get('/:slug', async (req, res) => {
  try {
    const business = await Business.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true
    }).select('-owner');
    if (!business) return res.status(404).json({ message: 'Business not found' });
    res.json(business);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Submit a lead from public landing page
router.post('/:slug/leads', async (req, res) => {
  try {
    const business = await Business.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true
    });
    if (!business) return res.status(404).json({ message: 'Business not found' });

    const { name, phone, email, message, service } = req.body;
    if (!name || !phone) return res.status(400).json({ message: 'Name and phone are required' });

    const lead = await Lead.create({
      business: business._id,
      name, phone, email, message, service
    });
    res.status(201).json({ message: 'Inquiry submitted successfully!', lead });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
