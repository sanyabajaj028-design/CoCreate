const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Idea = require('../models/Idea');

// Create Idea
router.post('/', auth, async (req, res) => {
  const { title, description, requiredSkills } = req.body;
  try {
    const newIdea = new Idea({
      title,
      description,
      requiredSkills,
      creator: req.user.id
    });
    const idea = await newIdea.save();
    res.json(idea);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get all ideas
router.get('/', async (req, res) => {
  try {
    const ideas = await Idea.find().populate('creator', 'name').sort({ date: -1 });
    res.json(ideas);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Apply to idea
router.post('/:id/apply', auth, async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ msg: 'Idea not found' });
    
    // Simplification: directly adding user to members list
    if (idea.members.includes(req.user.id)) {
        return res.status(400).json({ msg: 'Already a member' });
    }
    
    idea.members.push(req.user.id);
    await idea.save();
    res.json(idea);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
