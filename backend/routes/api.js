const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Lesson = require('../models/Lesson');
const Interaction = require('../models/Interaction');

const JWT_SECRET = process.env.JWT_SECRET || 'loop_learn_super_secret_dev_key';

// Middleware to verify token
const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// ── DATA FETCHING ─────────────────────────────────────
router.get('/lessons', async (req, res) => {
  const lessons = await Lesson.find({});
  res.json(lessons);
});

router.post('/lessons', requireAuth, async (req, res) => {
  try {
    const newLesson = new Lesson({
      ...req.body,
      lessonId: req.body.lessonId || `ul_${Date.now()}`,
      authorId: req.userId.toString(),
      enrollCount: 0,
      rating: 0
    });
    await newLesson.save();
    
    const user = await User.findById(req.userId);
    user.points += 10;
    user.pointHistory.unshift({ action: `Published: ${newLesson.title}`, points: 10, type: 'earn' });
    await user.save();

    res.status(201).json(newLesson);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create lesson' });
  }
});

router.get('/interactions', async (req, res) => {
  const interactions = await Interaction.find({});
  res.json(interactions);
});

// ── USER OPERATIONS ───────────────────────────────────
router.put('/profile', requireAuth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.userId, { $set: req.body }, { new: true });
  res.json(user);
});

router.post('/points/add', requireAuth, async (req, res) => {
  const { amount, reason } = req.body;
  const user = await User.findById(req.userId);
  user.points += amount;
  user.pointHistory.unshift({ action: reason, points: amount, type: 'earn' });
  await user.save();
  res.json({ points: user.points, history: user.pointHistory });
});

router.post('/points/subtract', requireAuth, async (req, res) => {
  const { amount, reason } = req.body;
  const user = await User.findById(req.userId);
  user.points = Math.max(0, user.points - amount);
  user.pointHistory.unshift({ action: reason, points: amount, type: 'spend' });
  await user.save();
  res.json({ points: user.points, history: user.pointHistory });
});

router.post('/lessons/view', requireAuth, async (req, res) => {
  const { lessonId } = req.body;
  const user = await User.findById(req.userId);
  if (!user.viewedLessons.includes(lessonId)) {
    user.viewedLessons.push(lessonId);
    await user.save();
  }
  res.json({ viewedLessons: user.viewedLessons });
});

// ── INTERACTIONS (Likes & Comments) ───────────────────
router.post('/interactions/like', requireAuth, async (req, res) => {
  const { lessonId } = req.body;
  const userIdStr = req.userId.toString();
  
  let interaction = await Interaction.findOne({ lessonId });
  if (!interaction) {
    interaction = new Interaction({ lessonId, likes: 0, likedBy: [], comments: [] });
  }

  const hasLiked = interaction.likedBy.includes(userIdStr);
  if (hasLiked) {
    interaction.likedBy = interaction.likedBy.filter(id => id !== userIdStr);
    interaction.likes = Math.max(0, interaction.likes - 1);
  } else {
    interaction.likedBy.push(userIdStr);
    interaction.likes += 1;
  }
  
  await interaction.save();
  res.json(interaction);
});

router.post('/interactions/comment', requireAuth, async (req, res) => {
  const { lessonId, text } = req.body;
  const userIdStr = req.userId.toString();
  
  let interaction = await Interaction.findOne({ lessonId });
  if (!interaction) {
    interaction = new Interaction({ lessonId, likes: 0, likedBy: [], comments: [] });
  }

  interaction.comments.push({
    id: Date.now().toString(),
    userId: userIdStr,
    text,
    likes: 0,
    likedBy: [],
    replies: []
  });
  
  await interaction.save();
  res.json(interaction);
});

router.delete('/interactions/comment/:lessonId/:commentId', requireAuth, async (req, res) => {
  const { lessonId, commentId } = req.params;
  const interaction = await Interaction.findOne({ lessonId });
  if (interaction) {
    interaction.comments = interaction.comments.filter(c => c.id !== commentId);
    await interaction.save();
  }
  res.json(interaction);
});

router.post('/interactions/comment/like', requireAuth, async (req, res) => {
  const { lessonId, commentId } = req.body;
  const userIdStr = req.userId.toString();
  const interaction = await Interaction.findOne({ lessonId });
  
  if (interaction) {
    const comment = interaction.comments.find(c => c.id === commentId);
    if (comment) {
      const hasLiked = comment.likedBy.includes(userIdStr);
      if (hasLiked) {
        comment.likedBy = comment.likedBy.filter(id => id !== userIdStr);
        comment.likes = Math.max(0, comment.likes - 1);
      } else {
        comment.likedBy.push(userIdStr);
        comment.likes += 1;
      }
    }
    await interaction.save();
  }
  res.json(interaction);
});

router.post('/interactions/comment/reply', requireAuth, async (req, res) => {
  const { lessonId, commentId, text } = req.body;
  const interaction = await Interaction.findOne({ lessonId });
  
  if (interaction) {
    const comment = interaction.comments.find(c => c.id === commentId);
    if (comment) {
      comment.replies.push({
        id: Date.now().toString(),
        userId: req.userId.toString(),
        text
      });
    }
    await interaction.save();
  }
  res.json(interaction);
});

module.exports = router;
