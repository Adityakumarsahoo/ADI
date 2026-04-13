const mongoose = require('mongoose');

const BroadcastSchema = new mongoose.Schema({
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, default: 'info' }, // info, warning, success
    targetUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, // null = all users
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Broadcast', BroadcastSchema);
