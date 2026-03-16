const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const itemRoutes = require('./routes/items');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/items', itemRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CampusFinder API is running' });
});

// Connect to MongoDB then start server
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/campusfinder';

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    // Seed sample data if DB is empty
    const Item = require('./models/Item');
    const count = await Item.countDocuments();
    if (count === 0) {
      await seedData();
    }
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

async function seedData() {
  const Item = require('./models/Item');
  const samples = [
    {
      type: 'lost',
      title: 'Blue HAU ID Card',
      category: 'ID / Cards',
      description: 'Lost my HAU student ID somewhere near the library. Name on the card is Juan dela Cruz, BSIT 2-A.',
      location: 'Library',
      date: new Date('2026-03-10'),
      contactName: 'Juan dela Cruz',
      contactEmail: 'juan.delacruz@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'found',
      title: 'Black Samsung Phone',
      category: 'Phone / Gadget',
      description: 'Found a black Samsung phone near the cafeteria table. Screen has a small crack on the corner. Please describe your lock screen to claim.',
      location: 'Cafeteria',
      date: new Date('2026-03-12'),
      contactName: 'Maria Santos',
      contactEmail: 'maria.santos@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'lost',
      title: 'Brown Leather Wallet',
      category: 'Wallet / Purse',
      description: 'Lost my brown leather wallet inside the comfort room near Room 201. Contains IDs, cash, and ATM card.',
      location: 'Main Building',
      date: new Date('2026-03-11'),
      contactName: 'Carlo Reyes',
      contactEmail: 'carlo.reyes@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'found',
      title: 'Set of Keys with Lanyard',
      category: 'Keys',
      description: 'Found a set of keys with a blue HAU lanyard near the gymnasium entrance. Has around 4 keys attached.',
      location: 'Gymnasium',
      date: new Date('2026-03-13'),
      contactName: 'Ana Gomez',
      contactEmail: 'ana.gomez@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'lost',
      title: 'Gray Jansport Backpack',
      category: 'Bag / Backpack',
      description: 'Left my gray Jansport backpack in the computer lab on the 3rd floor. Contains laptop, notebooks, and charger inside.',
      location: 'Computer Lab',
      date: new Date('2026-03-09'),
      contactName: 'Rico Hernandez',
      contactEmail: 'rico.hernandez@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'found',
      title: 'Prescription Eyeglasses',
      category: 'Eyeglasses',
      description: 'Found a pair of prescription eyeglasses in a black case near the chapel area. Black frame, rectangular lenses.',
      location: 'Chapel',
      date: new Date('2026-03-14'),
      contactName: 'Liza Cruz',
      contactEmail: 'liza.cruz@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'found',
      title: 'Black Umbrella',
      category: 'Umbrella',
      description: 'Found a black folding umbrella left on a chair near the Engineering building hallway.',
      location: 'Engineering Building',
      date: new Date('2026-03-15'),
      contactName: 'Paolo Mendoza',
      contactEmail: 'paolo.mendoza@hau.edu.ph',
      status: 'active',
    },
    {
      type: 'lost',
      title: 'AirPods in White Case',
      category: 'Phone / Gadget',
      description: 'Lost my AirPods (2nd gen) in a white charging case somewhere near the parking area. Has a small sticker on the case.',
      location: 'Parking Area',
      date: new Date('2026-03-13'),
      contactName: 'Claire Bautista',
      contactEmail: 'claire.bautista@hau.edu.ph',
      status: 'active',
    },
  ];
  await Item.insertMany(samples);
  console.log('🌱 Sample data seeded');
}
