const mongoose = require('mongoose');
const User = require('./models/User');
const Due = require('./models/Due');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nodues';

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB...');

        console.log('\n--- SEARCHING FOR USER "24071a05d3" ---');
        const userByUsername = await User.findOne({ username: '24071a05d3' });
        console.log('Found by username:', userByUsername);

        const userByRoll = await User.findOne({ rollNumber: '24071a05d3' });
        console.log('Found by rollNumber:', userByRoll);

        const allUsers = await User.find({}, 'username rollNumber role name');
        console.log('\n--- ALL USERS (Summary) ---');
        console.table(allUsers.map(u => ({
            id: u._id.toString(),
            username: u.username,
            rollNumber: u.rollNumber,
            role: u.role,
            name: u.name
        })));

        console.log('\n--- DUES FOR THIS STUDENT ---');
        const dues = await Due.find({ studentRollNumber: '24071a05d3' });
        console.log(JSON.stringify(dues, null, 2));

        process.exit(0);
    })
    .catch(err => {
        console.error('Error:', err);
        process.exit(1);
    });
