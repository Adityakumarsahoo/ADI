const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
    role: { type: String, required: true },
    company: { type: String, required: true },
    date: { type: String },
    desc: { type: String },
    skills: [String],
    doc: { type: String },
    img: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
