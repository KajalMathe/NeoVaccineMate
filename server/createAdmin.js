const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User'); // Ensure the path is correct

dotenv.config();

const createAdmin = async () => {
    // Get credentials from command line arguments
    const [, , name, email, password] = process.argv;

    if (!name || !email || !password) {
        console.error('❌ Error: Please provide a name, email, and password.');
        console.log('Usage: node createAdmin.js "Admin Name" "admin@example.com" "strongpassword"');
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            // If user exists, promote them to admin
            existingUser.role = 'admin';
            existingUser.isVerified = true; // Ensure they are verified
            await existingUser.save();
            console.log(`✅ Success! Existing user "${email}" has been promoted to admin.`);
        } else {
            // If user does not exist, create a new admin user
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newAdmin = new User({
                name,
                email,
                password: hashedPassword,
                role: 'admin',
                isVerified: true, // Admins are verified by default
            });

            await newAdmin.save();
            console.log('✅ Success! New admin user has been created:');
            console.log(`   - Name: ${name}`);
            console.log(`   - Email: ${email}`);
        }

    } catch (err) {
        console.error(`Error creating admin user: ${err.message}`);
    } finally {
        await mongoose.disconnect();
        console.log('MongoDB Disconnected.');
    }
};

createAdmin();