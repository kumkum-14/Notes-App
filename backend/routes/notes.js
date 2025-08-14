// backend/routes/notes.js
const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const auth = require('../middleware/auth');

// Get notes (search + category) for logged-in user
router.get('/', auth, async (req, res) => {
  const search = req.query.search || '';
  const category = req.query.category || '';

  const filter = {
    user: req.user,
    $and: [
      {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { content: { $regex: search, $options: 'i' } },
        ],
      },
    ],
  };
  if (category) filter.$and.push({ category });

  try {
    const notes = await Note.find(filter).sort({ createdAt: -1 });
    return res.json(notes);
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
});

// Create note
router.post('/', auth, async (req, res) => {
  const { title, content, category } = req.body || {};
  if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });

  try {
    const note = new Note({
      user: req.user,
      title,
      content,
      category: (category && category.trim()) || 'General',
    });
    const saved = await note.save();
    return res.status(201).json(saved);
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
});

// Update note (owner only)
router.put('/:id', auth, async (req, res) => {
  const { title, content, category } = req.body || {};
  try {
    const updated = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      {
        ...(title !== undefined ? { title } : {}),
        ...(content !== undefined ? { content } : {}),
        ...(category !== undefined ? { category: category.trim() || 'General' } : {}),
      },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Note not found' });
    return res.json(updated);
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
});

// Delete note (owner only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const deleted = await Note.findOneAndDelete({ _id: req.params.id, user: req.user });
    if (!deleted) return res.status(404).json({ message: 'Note not found' });
    return res.json({ message: 'Note deleted' });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
