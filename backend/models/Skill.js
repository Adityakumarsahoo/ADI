const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    title: { type: String, required: true }, // e.g., Frontend, Backend
    skills: [{
        name: String,
        image: String
    }]
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
