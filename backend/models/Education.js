const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
    school: { type: String, required: true },
    degree: { type: String },
    date: { type: String },
    grade: { type: String },
    desc: { type: String },
    img: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);
