const mongoose = require('mongoose');

const GrowthRecordSchema = new mongoose.Schema({
    child: { type: mongoose.Schema.Types.ObjectId, ref: 'child', required: true },
    date: { type: Date, required: true },
    weight: { type: Number, required: true }, // in kg
    height: { type: Number, required: true }, // in cm
    notes: { type: String },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('growthRecord', GrowthRecordSchema);