const mongoose = require('mongoose');
module.exports = mongoose.model('Habit', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  frequency: { type: String, enum: ['daily', 'weekly'], default: 'daily' },
  goal: { type: String, trim: true, default: '' },
  completions: { type: [String], default: [] }, // 'YYYY-MM-DD'
}, { timestamps: true }));
