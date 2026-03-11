const router = require('express').Router();
const Due = require('../models/Due');
const User = require('../models/User');

// Get all dues
router.get('/', async (req, res) => {
    try {
        const dues = await Due.find().sort({ createdAt: -1 });
        res.json(dues);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a new due
router.post('/', async (req, res) => {
    try {
        const { studentRollNumber, studentName, department, amount, reason } = req.body;

        // Create new due
        const newDue = new Due({
            studentRollNumber,
            studentName,
            department,
            amount,
            reason
        });
        const savedDue = await newDue.save();

        // Auto-create student user if not exists
        const existingUser = await User.findOne({
            rollNumber: { $regex: new RegExp(`^${studentRollNumber}$`, 'i') }
        });

        if (!existingUser) {
            const newUser = new User({
                username: studentRollNumber.toLowerCase(),
                password: 'password123',
                name: studentName,
                role: 'STUDENT',
                rollNumber: studentRollNumber,
                department: department // Assign them to the dept where due was raised initially or generic
            });
            await newUser.save();
        }

        res.status(201).json(savedDue);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Clear a due
router.put('/:id/clear', async (req, res) => {
    try {
        const updatedDue = await Due.findByIdAndUpdate(
            req.params.id,
            { status: 'CLEARED' },
            { new: true }
        );
        res.json(updatedDue);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
