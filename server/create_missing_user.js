const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nodues';

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB...');

        const username = '24071a05d3';

        // Check if exists again to be safe
        const existing = await User.findOne({ username });
        if (existing) {
            console.log('User already exists:', existing);
            process.exit(0);
        }

        const newUser = new User({
            username: username,
            password: 'password123',
            name: 'Sriram',
            email: 'sriram@example.com',
            role: 'STUDENT',
            rollNumber: '24071a05d3',
            department: 'Computer Science' // Defaulting to CS
        });

        await newUser.save();
        console.log('User created successfully:', newUser);

        process.exit(0);
    })
    .catch(err => {
        console.error('Error:', err);
        process.exit(1);
    });
