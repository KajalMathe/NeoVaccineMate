const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator'); // <-- THIS LINE WAS MISSING
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const User = require('../models/User');
const Child = require('../models/Child');
const Vaccine = require('../models/Vaccine');

// This line protects all subsequent routes in this file
router.use(auth, admin);

// @route   GET api/admin/stats
// @desc    Get dashboard stats for admin panel
router.get('/stats', async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const childCount = await Child.countDocuments();
        const vaccineCount = await Vaccine.countDocuments();
        res.json({ userCount, childCount, vaccineCount });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET api/admin/users
// @desc    Get all users (for User Management page)
router.get('/users', async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/admin/vaccines
// @desc    Get all master vaccines
router.get('/vaccines', async (req, res) => {
    try {
        const vaccines = await Vaccine.find().sort({ dueInDays: 'asc' });
        res.json(vaccines);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   POST api/admin/vaccines
// @desc    Add a new master vaccine
router.post('/vaccines', [
    check('name', 'Name is required').not().isEmpty(),
    check('dueInDays', 'Due days must be a number').isNumeric()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const newVaccine = new Vaccine(req.body);
        await newVaccine.save();
        res.json(newVaccine);
    } catch (err) {
        // Handle duplicate vaccine name error
        if (err.code === 11000) {
            return res.status(400).json({ msg: 'A vaccine with this name already exists.' });
        }
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/admin/vaccines/:id
// @desc    Update a master vaccine
router.put('/vaccines/:id', async (req, res) => {
    try {
        const vaccine = await Vaccine.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!vaccine) return res.status(404).json({ msg: 'Vaccine not found' });
        res.json(vaccine);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/admin/vaccines/:id
// @desc    Delete a master vaccine
router.delete('/vaccines/:id', async (req, res) => {
    try {
        const vaccine = await Vaccine.findByIdAndDelete(req.params.id);
        if (!vaccine) return res.status(404).json({ msg: 'Vaccine not found' });
        res.json({ msg: 'Vaccine deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/admin/users/:id
// @desc    Delete a user
router.delete('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });
        // Prevent an admin from deleting their own account
        if (user.id === req.user.id) {
            return res.status(400).json({ msg: 'You cannot delete your own admin account.' });
        }
        await User.findByIdAndDelete(req.params.id);
        res.json({ msg: 'User deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET api/admin/reports/vaccination-status
// @desc    Get system-wide vaccination status report
router.get('/reports/vaccination-status', async (req, res) => {
    try {
        const stats = await Child.aggregate([
            { $unwind: '$vaccinationSchedule' },
            { $group: {
                _id: '$vaccinationSchedule.status',
                count: { $sum: 1 }
            }}
        ]);
        res.json(stats);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});
// @route   GET api/admin/reports/registrations
// @desc    Get user registration stats by month
router.get('/reports/registrations', async (req, res) => {
    try {
        const stats = await User.aggregate([
            {
                $group: {
                    _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        const monthMap = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const formattedStats = stats.map(item => ({
            name: `${monthMap[item._id.month - 1]} ${item._id.year}`,
            "New Users": item.count
        }));

        res.json(formattedStats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
module.exports = router;