const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern-basic';

// Middlewares
app.use(cors());
app.use(express.json());

// Mongoose model (simple Note)
const noteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Note = mongoose.models.Note || mongoose.model('Note', noteSchema);

// Routes
const router = express.Router();
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) return res.status(400).json({ error: 'text required' });
    const n = new Note({ text: text.trim() });
    await n.save();
    res.status(201).json(n);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.use('/api/notes', router);

// Serve frontend in production (expects frontend/dist)
const distPath = path.join(__dirname, '..', 'frontend', 'dist');
if (require('fs').existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('API running. Build frontend and place it in frontend/dist to serve single-app.');
  });
}

// Connect DB and start server
mongoose.connect(MONGODB_URI, { })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log('Server listening on port', PORT));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    // still start server (useful for frontend-only dev)
    app.listen(PORT, () => console.log('Server listening on port', PORT, '(DB not connected)'));
  });
