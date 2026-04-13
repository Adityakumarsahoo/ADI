const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
    user_type: { type: String },
    from_email: { type: String },
    from_name: { type: String },
    subject: { type: String },
    message: { type: String },
    seen: { type: Boolean, default: false },
    date: { type: String, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Contact', ContactSchema);
