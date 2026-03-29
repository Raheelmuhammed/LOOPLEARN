const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String, default: '👤' },
  bio: { type: String, default: 'I am a lifelong learner.' },
  gender: { type: String, default: 'Prefer not to say' },
  phone: { type: String, default: '' },
  address: { type: String, default: '' },
  points: { type: Number, default: 0 },
  viewedLessons: [{ type: String }],
  pointHistory: [{
    action: String,
    points: Number,
    type: { type: String, enum: ['earn', 'spend'] },
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
