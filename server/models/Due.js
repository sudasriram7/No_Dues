const mongoose = require('mongoose');

const dueSchema = new mongoose.Schema({
  studentRollNumber: { type: String, required: true },
  studentName: { type: String, required: true },
  department: { type: String, required: true },
  amount: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, required: true, enum: ['PENDING', 'CLEARED'], default: 'PENDING' }
}, { timestamps: true });

module.exports = mongoose.model('Due', dueSchema);
