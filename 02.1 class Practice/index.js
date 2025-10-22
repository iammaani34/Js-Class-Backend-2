import express from 'express';
import dotenv from 'dotenv';
import connection_db from './utils/db.js';
import cors from 'cors';
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connection_db();

app.get('/', (req, res) => {
    res.send(" MY Name is Abdul Rehman ");
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});