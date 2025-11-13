const mongoose = require('mongoose');

const VaccineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
  },
  // The number of days after birth the vaccine is due
  dueInDays: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model('vaccine', VaccineSchema);