const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Re-use the nodemailer transporter from your auth.js
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

// @route   POST api/contact
// @desc    Handle contact form submission
// @access  Public
router.post(
    '/',
    [
        check('name', 'Name is required').not().isEmpty(),
        check('email', 'Please include a valid email').isEmail(),
        check('message', 'Message is required').not().isEmpty(),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, message } = req.body;

        const mailOptions = {
            from: `"${name}" <${email}>`, // Shows the sender's name and email
            to: process.env.EMAIL_USER,    // Sends the email to you (the admin)
            subject: `New Contact Form Message from ${name}`,
            html: `
                <h2>New Message from NeoVaccineMate Contact Form</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <hr />
                <h3>Message:</h3>
                <p>${message}</p>
            `,
        };

        try {
            await transporter.sendMail(mailOptions);
            res.json({ msg: 'Thank you! Your message has been sent successfully.' });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server error: Could not send message.');
        }
    }
);

module.exports = router;