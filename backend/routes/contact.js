const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST: Submit Contact Form
router.post('/', async (req, res) => {
    try {
        const { user_type, from_email, from_name, subject, message } = req.body;

        const newContact = new Contact({
            user_type,
            from_email,
            from_name,
            subject,
            message
        });

        const contact = await newContact.save();
        res.json(contact);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
