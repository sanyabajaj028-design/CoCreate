const mongoose = require('mongoose');

const IdeaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  requiredSkills: { type: [String], required: true },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, default: 'Open' },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Idea', IdeaSchema);
