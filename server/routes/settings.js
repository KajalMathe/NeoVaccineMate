const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Settings = require('../models/Settings');

// Middleware to ensure a settings document always exists
const ensureSettings = async (req, res, next) => {
    let settings = await Settings.findOne({ singleton: 'main_settings' });
    if (!settings) {
        settings = new Settings();
        await settings.save();
    }
    req.settings = settings;
    next();
};

// GET route to fetch settings
router.get('/', [auth, admin, ensureSettings], (req, res) => res.json(req.settings));

// PUT route to update settings
router.put('/', [auth, admin, ensureSettings], async (req, res) => {
    try {
        const settings = await Settings.findOneAndUpdate(
            { singleton: 'main_settings' },
            { $set: req.body },
            { new: true }
        );
        res.json(settings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;