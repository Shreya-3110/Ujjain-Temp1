const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  status: { type: String, required: true }, // e.g., 'Completed', 'Ongoing', 'Tender Stage'
  description: { type: String, required: true },
  category: { type: String, required: true }, // e.g., 'Heritage', 'Mobility', 'Environment'
  imageUrl: { type: String, default: '/images/placeholder.jpg' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', projectSchema);
