const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth'); // Your authentication middleware
const Child = require('../models/Child');
const Vaccine = require('../models/Vaccine');

// --- Helper function to generate the schedule ---
const generateSchedule = async (dob) => {
    const masterVaccines = await Vaccine.find().sort({ dueInDays: 'asc' });
    if (masterVaccines.length === 0) {
        throw new Error('Master vaccine list not found in the database.');
    }
    const schedule = masterVaccines.map(vaccine => {
        const dueDate = new Date(dob);
        dueDate.setDate(dueDate.getDate() + vaccine.dueInDays);
        return {
            vaccineName: vaccine.name,
            dueDate: dueDate,
            status: 'due'
        };
    });
    return schedule;
};

// --- Route to ADD a new child ---
router.post(
    '/',
    [
        auth,
        [
            check('name', 'Name is required').not().isEmpty(),
            check('dateOfBirth', 'Date of birth is required').isISO8601().toDate(),
            check('gender', 'Gender is required').isIn(['Male', 'Female', 'Other']),
        ],
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { name, dateOfBirth, gender } = req.body;
        try {
            const vaccinationSchedule = await generateSchedule(dateOfBirth);
            const newChild = new Child({ name, dateOfBirth, gender, parent: req.user.id, vaccinationSchedule });
            const child = await newChild.save();
            res.json(child);
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    }
);

// --- Route to GET ALL children for a parent ---
router.get('/', auth, async (req, res) => {
    try {
        const children = await Child.find({ parent: req.user.id }).sort({ dateOfBirth: 'desc' });
        res.json(children);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// --- Route to GET ONE child by ID ---
router.get('/:id', auth, async (req, res) => {
    try {
        const child = await Child.findById(req.params.id);
        if (!child) {
            return res.status(404).json({ msg: 'Child not found' });
        }
        if (child.parent.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }
        res.json(child);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Child not found' });
        }
        res.status(500).send('Server Error');
    }
});

// --- Route to UPDATE a vaccine's status (This is the missing part) ---
router.patch('/:childId/vaccine/:vaccineName', auth, async (req, res) => {
    try {
        const child = await Child.findById(req.params.childId);
        if (!child) {
            return res.status(404).json({ msg: 'Child not found' });
        }
        if (child.parent.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }
        const vaccineToUpdate = child.vaccinationSchedule.find(
            (v) => v.vaccineName === req.params.vaccineName
        );
        if (!vaccineToUpdate) {
            return res.status(404).json({ msg: 'Vaccine not found in schedule' });
        }
        
        // Update status and record the date
        vaccineToUpdate.status = 'given';
        vaccineToUpdate.givenDate = new Date();
        
        await child.save();
        res.json(child); // Send back the updated child object
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
const GrowthRecord = require('../models/GrowthRecord'); // <-- ADD this line at the top

// ... (your existing POST, GET, and PATCH routes for children)

// @route   POST api/children/:childId/growth
// @desc    Add a growth record for a child
router.post('/:childId/growth', auth, [
    check('date', 'Date is required').isISO8601().toDate(),
    check('weight', 'Weight is required and must be a number').isNumeric(),
    check('height', 'Height is required and must be a number').isNumeric(),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const child = await Child.findById(req.params.childId);
        if (!child || child.parent.toString() !== req.user.id) {
            return res.status(404).json({ msg: 'Child not found or unauthorized' });
        }
        const newRecord = new GrowthRecord({ ...req.body, child: req.params.childId });
        await newRecord.save();
        res.json(newRecord);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET api/children/:childId/growth
// @desc    Get all growth records for a child
router.get('/:childId/growth', auth, async (req, res) => {
    try {
        const child = await Child.findById(req.params.childId);
        if (!child || child.parent.toString() !== req.user.id) {
            return res.status(404).json({ msg: 'Child not found or unauthorized' });
        }
        const records = await GrowthRecord.find({ child: req.params.childId }).sort({ date: 'asc' });
        res.json(records);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});
module.exports = router;