const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// User -> Admin (reply)
router.post('/user', async (req, res) => {
    try {
        const { fromUser, title, message } = req.body;
        if (!fromUser || !message) return res.status(400).json({ msg: 'fromUser and message are required' });
        const msg = await new Message({ fromUser, title, message }).save();
        res.json(msg);
    } catch (err) {
        console.error('[messages]', err.message || err);
        res.status(500).send('Server Error');
    }
});

// Admin inbox
router.get('/admin', async (req, res) => {
    try {
        const items = await Message.find()
            .populate('fromUser', 'name email avatar role')
            .sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        console.error('[messages]', err.message || err);
        res.status(500).send('Server Error');
    }
});

// Mark as seen by admin
router.put('/admin/:id', async (req, res) => {
    try {
        const msg = await Message.findByIdAndUpdate(req.params.id, { seenByAdmin: true }, { new: true });
        if (!msg) return res.status(404).json({ msg: 'Message not found' });
        res.json(msg);
    } catch (err) {
        console.error('[messages]', err.message || err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
