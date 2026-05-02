// Run this once: node seed-demo.js
// Make sure your backend .env is configured with MONGODB_URI

require('dotenv').config();
const mongoose = require('mongoose');
const Business = require('./models/Business');
const User = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/localbiz');
  console.log('Connected to MongoDB');

  // Check if demo already exists
  const existing = await Business.findOne({ slug: 'demo-clinic' });
  if (existing) {
    console.log('Demo clinic already exists!');
    process.exit(0);
  }

  // Create a demo user (owner)
  let demoUser = await User.findOne({ email: 'demo@bizlaunch.com' });
  if (!demoUser) {
    demoUser = await User.create({
      name: 'Demo Owner',
      email: 'demo@bizlaunch.com',
      password: 'demo123456'
    });
  }

  await Business.create({
    owner: demoUser._id,
    slug: 'demo-clinic',
    name: 'HealthFirst Clinic',
    tagline: 'Your health is our priority',
    description: 'A trusted multi-specialty clinic offering quality healthcare for the whole family. Our experienced doctors and staff are committed to providing personalized, compassionate care.',
    category: 'clinic',
    phone: '+91 98765 43210',
    email: 'care@healthfirst.com',
    address: '12, Anna Salai, T. Nagar, Chennai – 600017',
    whatsapp: '+919876543210',
    instagram: '@healthfirstclinic',
    hours: 'Mon–Sat: 9am–8pm | Sun: 10am–2pm',
    primaryColor: '#0ea5e9',
    isPublished: true,
    services: [
      { name: 'General Consultation', price: '₹300', description: 'Expert consultation with our experienced general physicians.' },
      { name: 'Blood Tests', price: 'From ₹199', description: 'Complete blood count, sugar, thyroid, and more.' },
      { name: 'Pediatric Care', price: '₹350', description: 'Specialized care for infants, children, and teenagers.' },
      { name: 'ECG / Heart Check', price: '₹500', description: 'Electrocardiogram and basic cardiac screening.' },
      { name: 'Vaccination', price: 'Varies', description: 'All standard adult and child vaccinations available.' },
      { name: 'Home Visit', price: '₹800', description: 'Doctor visit at your doorstep for elderly or immobile patients.' },
    ]
  });

  console.log('✅ Demo clinic seeded! Visit: http://localhost:5173/biz/demo-clinic');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
