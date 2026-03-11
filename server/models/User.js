const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // In a real app, hash this!
    name: { type: String, required: true },
    email: { type: String, unique: true, sparse: true },
    role: { type: String, required: true, enum: ['STUDENT', 'FACULTY'] },
    department: { type: String }, // For faculty: managed dept, For student: enrolled dept
    rollNumber: { type: String, sparse: true } // Only for students
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
