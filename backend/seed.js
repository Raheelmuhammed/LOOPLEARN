require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Lesson = require('./models/Lesson');
const Interaction = require('./models/Interaction');

// We copy the data structure manually here to ensure pure CommonJS compatibility
const DEMO_USERS = [
  { id: 'u1', name: 'Alex Chen', email: 'u1@looplearn.com', avatar: '🧑‍💻', bio: 'Full-stack dev by day, guitar player by night.', gender: 'Male', phone: '+1 (415) 555-0192', address: '123 Market St, San Francisco', points: 3420 },
  { id: 'u2', name: 'Priya Sharma', email: 'u2@looplearn.com', avatar: '👩‍🎨', bio: 'UX designer & Figma wizard.', gender: 'Female', phone: '+91 98765 43210', address: 'Mumbai, India', points: 2100 },
  { id: 'u3', name: 'Marcus Williams', email: 'u3@looplearn.com', avatar: '🎸', bio: 'Guitar teacher with 10 years of experience.', gender: 'Male', phone: '+1 (615) 555-0347', address: 'Nashville, TN', points: 5800 },
  { id: 'u4', name: 'Sofia Hernandez', email: 'u4@looplearn.com', avatar: '🌍', bio: 'Language coach.', gender: 'Female', phone: '+34 612 345 678', address: 'Barcelona, Spain', points: 2850 },
  { id: 'u5', name: 'Kenji Tanaka', email: 'u5@looplearn.com', avatar: '📸', bio: 'Street photographer.', gender: 'Male', phone: '+81 90-1234-5678', address: 'Tokyo, Japan', points: 1600 },
];

const LESSONS = [
  {
    lessonId: 'l1', title: 'Build a React App from Scratch', category: 'Code', difficulty: 'Intermediate', duration: 45, xp: 120, emoji: '⚛️', youtubeId: 'bMknfKXIFA8',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', authorId: 'u1', description: 'Learn to scaffold a React app with Vite.', format: 'Video', enrollCount: 284, rating: 4.8, tags: ['React', 'Vite', 'JavaScript']
  },
  {
    lessonId: 'l2', title: 'Figma for Beginners: Design Your First UI', category: 'Design', difficulty: 'Beginner', duration: 30, xp: 80, emoji: '🎨', youtubeId: 'c9Wg6Cb_YlU',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80', authorId: 'u2', description: 'Master Figma from zero.', format: 'Image', enrollCount: 512, rating: 4.9, tags: ['Figma', 'UI', 'Design']
  },
  {
    lessonId: 'l3', title: 'Guitar Fundamentals: Your First 3 Chords', category: 'Music', difficulty: 'Beginner', duration: 20, xp: 60, emoji: '🎸', youtubeId: 'BBz-Jyr23M4',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=80', authorId: 'u3', description: 'Go from zero to playing your favorite songs.', format: 'Video', enrollCount: 731, rating: 4.7, tags: ['Guitar', 'Beginner', 'Music']
  },
  {
    lessonId: 'l4', title: 'Node.js REST API in 60 Minutes', category: 'Code', difficulty: 'Intermediate', duration: 60, xp: 150, emoji: '🟢', youtubeId: 'Oe421EPjeBE',
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80', authorId: 'u1', description: 'Build a fully-featured REST API with Node.js', format: 'Text', enrollCount: 198, rating: 4.6, tags: ['Node.js', 'API', 'Backend']
  },
  {
    lessonId: 'l5', title: 'Spanish in 30 Days: Survival Phrases', category: 'Language', difficulty: 'Beginner', duration: 25, xp: 70, emoji: '🇪🇸', youtubeId: 'N6pM0KEDO2c',
    image: 'https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?w=800&q=80', authorId: 'u4', description: 'The essential Spanish phrases for travel.', format: 'Video', enrollCount: 892, rating: 4.9, tags: ['Spanish', 'Language', 'Travel']
  },
  {
    lessonId: 'l6', title: 'User Research Methods That Actually Work', category: 'Design', difficulty: 'Intermediate', duration: 35, xp: 100, emoji: '🔍', youtubeId: 'XwTvebVzohw',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80', authorId: 'u2', description: 'Learn user interviews, usability testing.', format: 'Text', enrollCount: 267, rating: 4.7, tags: ['UX', 'Research', 'Design']
  },
  {
    lessonId: 'l7', title: 'Street Photography: Find the Shot', category: 'Photography', difficulty: 'Beginner', duration: 40, xp: 90, emoji: '📷', youtubeId: 'gH2Z_w_bX9U',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80', authorId: 'u5', description: 'Capture powerful street photos.', format: 'Image', enrollCount: 443, rating: 4.8, tags: ['Photography', 'Street', 'Lightroom']
  },
  {
    lessonId: 'l8', title: 'Music Theory: Scales & Modes Demystified', category: 'Music', difficulty: 'Advanced', duration: 50, xp: 130, emoji: '🎼', youtubeId: '_eKTOMhpy2w',
    image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80', authorId: 'u3', description: 'Unlock the mystery of scales.', format: 'Video', enrollCount: 156, rating: 4.5, tags: ['Music Theory', 'Scales', 'Composition']
  },
  {
    lessonId: 'l9', title: 'Tailwind CSS: Utility-First Mastery', category: 'Code', difficulty: 'Beginner', duration: 35, xp: 90, emoji: '🌊', youtubeId: 'UBOj6rqRUME',
    image: 'https://images.unsplash.com/photo-1564865878688-9a244444042a?w=800&q=80', authorId: 'u1', description: 'Learn Tailwind CSS from scratch.', format: 'Video', enrollCount: 601, rating: 4.8, tags: ['Tailwind', 'CSS', 'Design']
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/looplearn');
    console.log('Connected to MongoDB. Wiping existing data...');
    
    await User.deleteMany({});
    await Lesson.deleteMany({});
    await Interaction.deleteMany({});

    console.log('Seeding Users...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const userMap = {}; // Maps 'u1' to MongoDB _id string
    for (const u of DEMO_USERS) {
      const newUser = new User({
        email: u.email,
        password: hashedPassword,
        name: u.name,
        avatar: u.avatar,
        bio: u.bio,
        gender: u.gender,
        phone: u.phone,
        address: u.address,
        points: u.points,
        viewedLessons: []
      });
      await newUser.save();
      userMap[u.id] = newUser._id.toString();
    }

    console.log('Seeding Lessons...');
    for (const l of LESSONS) {
      // Map authorId 'u1' to the raw MongoDB string ID
      const realAuthorId = userMap[l.authorId] || userMap['u1'];
      const newLesson = new Lesson({ ...l, authorId: realAuthorId });
      await newLesson.save();
    }

    console.log('Seeding complete! You can now log in with u1@looplearn.com and password123');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
