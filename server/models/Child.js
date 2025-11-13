const mongoose = require('mongoose');

const VaccineStatusSchema = new mongoose.Schema({
  vaccineName: { type: String, required: true },
  dueDate: { type: Date, required: true },
  givenDate: { type: Date },
  status: {
    type: String,
    enum: ['due', 'overdue', 'given'],
    default: 'due',
  },
});

const ChildSchema = new mongoose.Schema({
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true,
  },
  vaccinationSchedule: [VaccineStatusSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('child', ChildSchema);