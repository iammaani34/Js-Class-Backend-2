import express from 'express';

import dotenv from 'dotenv';

import connectDB from './utils/db.js';

dotenv.config();

const app = expres();
const PORT = process.env.PORT || 3000;

connectDB();

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
