const mongoose = require('mongoose');
const Vaccine = require('./models/Vaccine'); // Make sure this path is correct

// --- IMPORTANT ---
// This is your database connection string.
// For security, this should ALWAYS be in a .env file, not directly in the code.
// Remember to change your password in MongoDB Atlas and update it here.
const DB_CONNECTION_STRING = "mongodb+srv://neovaccinate:Neovaccinate1@cluster0.ougbr8r.mongodb.net/neovaccinate?retryWrites=true&w=majority";

// The complete master list of vaccines based on the National Immunization Schedule (India)
const masterVaccines = [
  { name: 'BCG (Birth)', description: 'Protects against tuberculosis.', dueInDays: 0 },
  { name: 'Hepatitis B - Birth Dose', description: 'First dose to protect against Hepatitis B.', dueInDays: 0 },
  { name: 'OPV - Birth Dose', description: 'Oral Polio Vaccine given at birth.', dueInDays: 0 },
  { name: 'OPV - 1st Dose (6 Weeks)', description: 'First dose of Oral Polio Vaccine.', dueInDays: 42 },
  { name: 'Pentavalent - 1st Dose (6 Weeks)', description: 'Protects against Diphtheria, Tetanus, Pertussis, Hepatitis B and Hib.', dueInDays: 42 },
  { name: 'Rotavirus - 1st Dose (6 Weeks)', description: 'First dose for rotavirus gastroenteritis protection.', dueInDays: 42 },
  { name: 'PCV - 1st Dose (6 Weeks)', description: 'First dose of Pneumococcal Conjugate Vaccine.', dueInDays: 42 },
  { name: 'OPV - 2nd Dose (10 Weeks)', description: 'Second dose of Oral Polio Vaccine.', dueInDays: 70 },
  { name: 'Pentavalent - 2nd Dose (10 Weeks)', description: 'Second dose for DTP, HepB, Hib protection.', dueInDays: 70 },
  { name: 'Rotavirus - 2nd Dose (10 Weeks)', description: 'Second dose for rotavirus protection.', dueInDays: 70 },
  { name: 'OPV - 3rd Dose (14 Weeks)', description: 'Third dose of Oral Polio Vaccine.', dueInDays: 98 },
  { name: 'Pentavalent - 3rd Dose (14 Weeks)', description: 'Third dose for DTP, HepB, Hib protection.', dueInDays: 98 },
  { name: 'Rotavirus - 3rd Dose (14 Weeks)', description: 'Third dose for rotavirus protection.', dueInDays: 98 },
  { name: 'PCV - Booster (9 Months)', description: 'Booster dose of Pneumococcal Conjugate Vaccine.', dueInDays: 270 },
  { name: 'Measles & Rubella (MR) - 1st Dose (9 Months)', description: 'First dose to protect against Measles and Rubella.', dueInDays: 270 },
  { name: 'Vitamin A - 1st Dose (9 Months)', description: 'First dose of Vitamin A supplementation.', dueInDays: 270 },
  { name: 'DPT - 1st Booster (16-24 Months)', description: 'First booster for Diphtheria, Pertussis, and Tetanus.', dueInDays: 480 },
  { name: 'Measles & Rubella (MR) - 2nd Dose (16-24 Months)', description: 'Second dose for Measles and Rubella protection.', dueInDays: 480 },
  { name: 'OPV - Booster (16-24 Months)', description: 'Booster dose of Oral Polio Vaccine.', dueInDays: 480 },
  { name: 'Vitamin A - 2nd Dose (18 Months)', description: 'Subsequent doses every 6 months until 5 years of age.', dueInDays: 540 },
  { name: 'DPT - 2nd Booster (5-6 Years)', description: 'Second booster for Diphtheria, Pertussis, and Tetanus.', dueInDays: 1825 },
  { name: 'Tdap/Td (10 Years)', description: 'Booster dose for Tetanus and Diphtheria.', dueInDays: 3650 },
  { name: 'Tdap/Td (16 Years)', description: 'Booster dose for Tetanus and Diphtheria.', dueInDays: 5840 },
];

const seedDB = async () => {
  try {
    // Connect to MongoDB using the provided string
    await mongoose.connect(DB_CONNECTION_STRING);
    console.log('MongoDB Connected Successfully...');

    // Clear existing vaccines to avoid duplicates and errors
    await Vaccine.deleteMany({});
    console.log('Existing vaccines cleared from the database.');

    // Insert the new master list of vaccines
    await Vaccine.insertMany(masterVaccines);
    console.log('✅ Master vaccine list has been successfully seeded!');

  } catch (err) {
    console.error(`❌ Error seeding database: ${err.message}`);
    process.exit(1);
  } finally {
    // Disconnect from the database
    mongoose.disconnect();
    console.log('MongoDB Disconnected.');
  }
};

// Run the seeding function
seedDB();