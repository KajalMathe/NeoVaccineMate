const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Settings = require('./models/Settings'); // Ensure the path is correct

dotenv.config();

const seedSettings = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        // Find the settings document, or create it if it doesn't exist
        const existingSettings = await Settings.findOne({ singleton: 'main_settings' });

        if (existingSettings) {
            console.log('✅ Settings document already exists. No action needed.');
        } else {
            const newSettings = new Settings({
                singleton: 'main_settings',
                maintenanceMode: false,
                disableRegistrations: false,
                reminderLeadTime: 3,
            });
            await newSettings.save();
            console.log('✅ Success! Default settings document has been created.');
        }

    } catch (err) {
        console.error(`❌ Error seeding settings: ${err.message}`);
    } finally {
        await mongoose.disconnect();
        console.log('MongoDB Disconnected.');
    }
};

seedSettings();