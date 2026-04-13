const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/', async (req, res) => {
    try {
        const members = await User.find({ status: 'approved' })
            .select('name role avatar specialization branch course github facebook resume portfolio')
            .sort({ createdAt: -1 });
        res.json(members);
    } catch (err) {
        console.error('[team]', err.message || err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
