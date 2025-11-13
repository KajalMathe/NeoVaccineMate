const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const crypto = require('crypto'); // <-- Required for generating reset tokens
const { check, validationResult } = require('express-validator');

const User = require('../models/User');
const Otp = require('../models/Otp');

// Configure Nodemailer
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

// @route   POST api/auth/register
// @desc    Register user and send OTP
router.post(
    '/register',
    [
        check('name', 'Name is required').not().isEmpty(),
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { name, email, password } = req.body;
        try {
            let user = await User.findOne({ email });
            if (user) {
                return res.status(400).json({ msg: 'User with this email already exists.' });
            }
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            const newUser = new User({ name, email, password: hashedPassword });
            await newUser.save();

            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            await new Otp({ email, otp }).save();

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'NeoVaccineMate - Email Verification',
                html: `<h3>Your OTP for verification is:</h3><h1>${otp}</h1><p>This code is valid for 5 minutes.</p>`,
            };
            transporter.sendMail(mailOptions, (error) => {
                if (error) {
                    console.error('Error sending verification email:', error);
                    return res.status(500).send('Error sending email.');
                }
                res.status(200).json({ msg: 'Verification OTP sent to your email.' });
            });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server error');
        }
    }
);

// @route   POST api/auth/verify-otp
// @desc    Verify OTP and activate user account
router.post('/verify-otp', [check('email').isEmail(), check('otp').isLength({ min: 6, max: 6 })], async (req, res) => {
    const { email, otp } = req.body;
    try {
        const otpRecord = await Otp.findOne({ email, otp });
        if (!otpRecord) {
            return res.status(400).json({ msg: 'Invalid OTP or OTP has expired.' });
        }
        let user = await User.findOne({ email });
        user.isVerified = true;
        await user.save();
        await Otp.deleteOne({ email, otp });

        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/auth/login
// @desc    Authenticate parent user & get token
router.post('/login', [check('email').isEmail(), check('password').exists()], async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || !user.isVerified) {
            return res.status(400).json({ msg: 'Invalid credentials or account not verified.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials.' });
        }
        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/auth/admin/login
// @desc    Authenticate admin user & get token
router.post('/admin/login', [check('email').isEmail(), check('password').exists()], async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || user.role !== 'admin') {
            return res.status(400).json({ msg: 'Invalid credentials or not an admin.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials.' });
        }
        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/auth/forgot-password
// @desc    Send a password reset OTP
router.post('/forgot-password', [check('email').isEmail()], async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            // For security, don't reveal if the user exists
            return res.status(200).json({ msg: 'If an account exists, an OTP has been sent.' });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Save OTP in database with timestamp
        await Otp.findOneAndUpdate(
            { email },
            { email, otp, createdAt: Date.now() },
            { upsert: true }
        );

        // Send OTP via email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'NeoVaccineMate - Password Reset OTP',
            html: `<h3>Your OTP for password reset is:</h3><h1>${otp}</h1><p>This code is valid for 10 minutes.</p>`,
        };

        transporter.sendMail(mailOptions, (error) => {
            if (error) {
                console.error('Error sending OTP email:', error);
                return res.status(500).send('Error sending email.');
            }
            res.status(200).json({ msg: 'OTP sent to your email.' });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   POST api/auth/reset-password
// @desc    Reset password using OTP
router.post(
    '/reset-password',
    [
        check('email').isEmail(),
        check('otp', 'OTP must be 6 digits').isLength({ min: 6, max: 6 }),
        check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        const { email, otp, password } = req.body;

        try {
            const otpRecord = await Otp.findOne({ email, otp });
            if (!otpRecord) return res.status(400).json({ msg: 'Invalid OTP or OTP expired.' });

            // Check OTP expiry (10 minutes)
            if (Date.now() - otpRecord.createdAt > 10 * 60 * 1000) {
                await Otp.deleteOne({ email, otp });
                return res.status(400).json({ msg: 'OTP has expired.' });
            }

            // Reset the user's password
            const user = await User.findOne({ email });
            user.password = await bcrypt.hash(password, 10);
            await user.save();

            // Delete OTP after successful reset
            await Otp.deleteOne({ email, otp });

            res.json({ msg: 'Password has been reset successfully.' });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    }
);


module.exports = router;