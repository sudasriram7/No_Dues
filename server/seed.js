const mongoose = require('mongoose');
const User = require('./models/User');
const Due = require('./models/Due');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nodues';

const MOCK_USERS = [
    {
        username: 'faculty',
        password: 'password123',
        email: 'sarah.wilson@institution.edu',
        name: 'Dr.Wilson',
        role: 'FACULTY',
        department: 'Library'
    },
    {
        username: 'faculty_sports',
        password: 'password123',
        email: 'sports.admin@institution.edu',
        name: 'Coach Carter',
        role: 'FACULTY',
        department: 'Sports'
    },
    {
        username: 'faculty_scholarship',
        password: 'password123',
        email: 'scholarship.admin@institution.edu',
        name: 'Mrs. Davis',
        role: 'FACULTY',
        department: 'Scholarship Section'
    },
    {
        username: 'faculty_hostel',
        password: 'password123',
        email: 'hostel.warden@institution.edu',
        name: 'Mr. Thompson',
        role: 'FACULTY',
        department: 'Hostel'
    },
    {
        username: 'faculty_accounts',
        password: 'password123',
        email: 'accounts.admin@institution.edu',
        name: 'Mrs. Roberts',
        role: 'FACULTY',
        department: 'Accounts'
    },
    {
        username: 'student1',
        password: 'password123',
        email: 'john.doe@gmail.com',
        name: 'John Doe',
        role: 'STUDENT',
        rollNumber: 'CS2021001',
        department: 'Computer Science'
    },
    {
        username: 'student2',
        password: 'password123',
        email: 'jane.smith@gmail.com',
        name: 'Jane Smith',
        role: 'STUDENT',
        rollNumber: 'ME2021045',
        department: 'Mechanical Engineering'
    }
];

const INITIAL_DUES = [
    {
        studentRollNumber: 'CS2021001',
        studentName: 'John Doe',
        department: 'Library',
        amount: 250,
        reason: 'Overdue Books (Introduction to Algorithms)',
        status: 'PENDING'
    },
    {
        studentRollNumber: 'CS2021001',
        studentName: 'John Doe',
        department: 'Sports',
        amount: 1500,
        reason: 'Damaged Basketball Kit',
        status: 'PENDING'
    },
    {
        studentRollNumber: 'ME2021045',
        studentName: 'Jane Smith',
        department: 'Hostel',
        amount: 1200,
        reason: 'Electricity Arrears',
        status: 'CLEARED'
    }
];

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB for seeding...');

        await User.deleteMany({});
        await Due.deleteMany({});

        await User.insertMany(MOCK_USERS);
        await Due.insertMany(INITIAL_DUES);

        console.log('Database seeded successfully!');
        process.exit(0);
    })
    .catch(err => {
        console.error('Seeding error:', err);
        process.exit(1);
    });
