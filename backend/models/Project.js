const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String },
    description: { type: String },
    image: { type: String }, // Base64 or URL
    tags: [String],
    category: { type: String },
    github: { type: String },
    webapp: { type: String },
    member: [{
        name: String,
        img: String,
        linkedin: String,
        github: String,
    }]
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
