const mongoose = require('mongoose');
const User = require('./models/User');
const Due = require('./models/Due');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nodues';

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB...');

        const users = await User.find({});
        console.log('\n--- USERS ---');
        console.log(JSON.stringify(users, null, 2));

        const dues = await Due.find({});
        console.log('\n--- DUES ---');
        console.log(JSON.stringify(dues, null, 2));

        process.exit(0);
    })
    .catch(err => {
        console.error('Error:', err);
        process.exit(1);
    });
