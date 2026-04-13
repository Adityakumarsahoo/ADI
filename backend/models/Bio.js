const mongoose = require('mongoose');

const BioSchema = new mongoose.Schema({
    name: { type: String },
    roles: [String],
    description: { type: String },
    github: { type: String },
    resume: { type: String },
    linkedin: { type: String },
    twitter: { type: String },
    insta: { type: String },
    facebook: { type: String },
    email: { type: String },
    phone: { type: String },
    image: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Bio', BioSchema);
