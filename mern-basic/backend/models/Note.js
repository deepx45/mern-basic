const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.models.Note || mongoose.model('Note', noteSchema);
