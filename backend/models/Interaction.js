const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
  lessonId: { type: String, required: true, unique: true },
  likes: { type: Number, default: 0 },
  likedBy: [{ type: String }], // Array of user emails or IDs
  comments: [{
    id: String,
    userId: String,
    text: String,
    timestamp: { type: Date, default: Date.now },
    likes: { type: Number, default: 0 },
    likedBy: [{ type: String }],
    replies: [{
      id: String,
      userId: String,
      text: String,
      timestamp: { type: Date, default: Date.now }
    }]
  }]
});

module.exports = mongoose.model('Interaction', interactionSchema);
