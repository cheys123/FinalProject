const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['lost', 'found'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'ID / Cards',
        'Phone / Gadget',
        'Wallet / Purse',
        'Keys',
        'Bag / Backpack',
        'Clothing / Accessories',
        'School Supplies',
        'Umbrella',
        'Eyeglasses',
        'Other',
      ],
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
      enum: [
        'Main Building',
        'Library',
        'Cafeteria',
        'Gymnasium',
        'Chapel',
        'Parking Area',
        'Engineering Building',
        'Computer Lab',
        'Classroom',
        'Restroom',
        'Hallway',
        'Other',
      ],
    },
    date: {
      type: Date,
      required: true,
    },
    contactName: {
      type: String,
      required: true,
      trim: true,
    },
    contactEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    status: {
      type: String,
      enum: ['active', 'claimed'],
      default: 'active',
    },
    imageUrl: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Text index for search
itemSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Item', itemSchema);
