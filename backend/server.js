const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/team', require('./routes/team'));
app.use('/api/messages', require('./routes/messages'));

app.get('/', (req, res) => {
    res.send('Portfolio Backend is running');
});

async function bootstrap() {
    const uri = process.env.MONGODB_URI;
    if (!uri || typeof uri !== 'string' || !uri.trim()) {
        console.error('\n✖ MONGODB_URI is missing or empty. Set it in backend/.env');
        console.error('  Example: MONGODB_URI=mongodb://127.0.0.1:27017/portfolio');
        console.error('  Or use a MongoDB Atlas connection string.\n');
        process.exit(1);
    }

    try {
        mongoose.set('strictQuery', true);
        await mongoose.connect(uri);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('\n✖ Could not connect to MongoDB:', err.message);
        console.error('  Check the URI, your network, and Atlas IP Access List (allow your IP or 0.0.0.0/0 for dev).\n');
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

bootstrap();
