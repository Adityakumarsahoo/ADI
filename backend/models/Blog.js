const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String },
    image: { type: String },
    content: { type: String },
    tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Blog', BlogSchema);
