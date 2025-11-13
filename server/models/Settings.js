const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
    // Use a fixed ID to ensure there's only one settings document
    singleton: {
        type: String,
        default: 'main_settings',
        unique: true
    },
    maintenanceMode: {
        type: Boolean,
        default: false
    },
    disableRegistrations: {
        type: Boolean,
        default: false
    },
    reminderLeadTime: {
        type: Number,
        default: 3 // Default: 3 days before due date
    },
});

module.exports = mongoose.model('settings', SettingsSchema);