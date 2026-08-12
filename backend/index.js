import express from "express";
import cors from 'cors';
const app = express();
const port = 1010;
import pool from './db/pool.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import habitRoutes from './routes/habitRoutes.js';
import habitLogRoutes from './routes/habitLogRoutes.js';
import cookieParser from 'cookie-parser';

app.use(express.json());
app.use(cors({ 
    origin: process.env.FRONTEND_URL, 
    credentials: true,
 }));
 app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('This is an Improve App');
})

app.get('/health-check', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running'});
});

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/habits', habitRoutes);
app.use('/habitLogs', habitLogRoutes);

async function startServer() {
    try {
        await pool.query('SELECT NOW()');
        console.log('Database connection successful');
        app.listen(port, '0.0.0.0',() => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error('Error starting server:', error);
        process.exit(1);
    }
}

startServer();