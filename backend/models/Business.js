const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },

  // Basic Info
  name: { type: String, required: true, trim: true },
  tagline: { type: String, trim: true },
  description: { type: String, trim: true },
  category: {
    type: String,
    enum: ['clinic', 'salon', 'restaurant', 'retail', 'education', 'gym', 'other'],
    default: 'other'
  },

  // Contact
  phone: { type: String },
  email: { type: String },
  address: { type: String },
  website: { type: String },

  // Social
  instagram: { type: String },
  whatsapp: { type: String },

  // Services
  services: [{
    name: { type: String },
    price: { type: String },
    description: { type: String }
  }],

  // Appearance
  primaryColor: { type: String, default: '#6366f1' },
  logoUrl: { type: String },

  // Hours
  hours: { type: String, default: 'Mon–Sat: 9am–6pm' },

  isPublished: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

businessSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Business', businessSchema);
