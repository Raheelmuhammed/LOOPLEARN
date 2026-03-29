const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  lessonId: { type: String, required: true, unique: true }, 
  title: String,
  category: String,
  difficulty: String,
  duration: Number,
  xp: Number,
  emoji: String,
  youtubeId: String,
  image: String,
  authorId: String,
  description: String,
  sections: [String],
  format: String,
  enrollCount: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Lesson', lessonSchema);
