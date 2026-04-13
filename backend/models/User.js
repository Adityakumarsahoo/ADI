const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
    role: { type: String },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    avatar: { type: String },
    github: { type: String },
    facebook: { type: String },
    resume: { type: String },
    portfolio: { type: String },
    phone: { type: String },
    specialization: { type: String },
    branch: { type: String },
    course: { type: String },
    address: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
