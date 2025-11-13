const cron = require('node-cron');
const nodemailer = require('nodemailer');
const Child = require('../models/Child');
const Settings = require('../models/Settings');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const checkAndSendReminders = async () => {
    console.log(`[${new Date().toLocaleString()}] ⏰ Running daily check for vaccination reminders...`);
    
    try {
        let settings = await Settings.findOne({ singleton: 'main_settings' });
        if (!settings) settings = new Settings();
        const leadTime = settings.reminderLeadTime;

        const children = await Child.find({}).populate('parent', 'email name');
        console.log(`[INFO] Found ${children.length} children to check.`);

        for (const child of children) {
            if (!child.parent) continue;

            const parentEmail = child.parent.email;
            const parentName = child.parent.name;

            for (const vaccine of child.vaccinationSchedule) {
                if (vaccine.status === 'given') continue;

                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const dueDate = new Date(vaccine.dueDate);
                dueDate.setHours(0, 0, 0, 0);

                // --- Logic for Upcoming Vaccinations ---
                const reminderDate = new Date(dueDate);
                reminderDate.setDate(dueDate.getDate() - leadTime);
                
                if (reminderDate.getTime() === today.getTime()) {
                    console.log(`[UPCOMING] Match for ${child.name} - Vaccine: ${vaccine.vaccineName}`);
                    const mailOptions = {
                        from: `NeoVaccineMate <${process.env.EMAIL_USER}>`,
                        to: parentEmail,
                        subject: `Upcoming Vaccination Reminder for ${child.name}`,
                        html: `
                            <p>Dear ${parentName},</p>
                            <p>This is a friendly reminder that your child, <strong>${child.name}</strong>, has an upcoming vaccination.</p>
                            <p><strong>Vaccine:</strong> ${vaccine.vaccineName}</p>
                            <p><strong>Due Date:</strong> ${dueDate.toLocaleDateString()}</p>
                            <p>Please schedule an appointment with your healthcare provider. Thank you for using NeoVaccineMate!</p>
                        `,
                    };
                    await transporter.sendMail(mailOptions);
                    console.log(`  -> Sent UPCOMING reminder to ${parentEmail}`);
                }

                // --- NEW Logic for DAILY Overdue Vaccinations ---
                if (dueDate < today) {
                    console.log(`[OVERDUE] Match for ${child.name} - Vaccine: ${vaccine.vaccineName}`);
                    const mailOptions = {
                        from: `NeoVaccineMate <${process.env.EMAIL_USER}>`,
                        to: parentEmail,
                        subject: `❗ Overdue Vaccination Alert for ${child.name}`,
                        html: `
                            <p>Dear ${parentName},</p>
                            <p>Our records indicate that your child, <strong>${child.name}</strong>, has an overdue vaccination.</p>
                            <p><strong>Vaccine:</strong> ${vaccine.vaccineName}</p>
                            <p><strong>Original Due Date:</strong> ${dueDate.toLocaleDateString()}</p>
                            <p>It is important to catch up on missed vaccinations as soon as possible. Please contact your doctor to reschedule.</p>
                        `,
                    };
                    await transporter.sendMail(mailOptions);
                    console.log(`  -> Sent OVERDUE reminder to ${parentEmail}`);
                }
            }
        }
    } catch (error) {
        console.error('--- ❌ ERROR DURING REMINDER CHECK ---', error);
    }
};

const startScheduler = () => {
    // This will run the check every day at 11:30 AM
    cron.schedule('40 11 * * *', checkAndSendReminders, {
        timezone: "Asia/Kolkata"
    });
    console.log('✅ Email reminder scheduler started. Will run every day at 11:30 AM.');
};

module.exports = { startScheduler };