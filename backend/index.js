import express from "express";
const app = express();
const port = 1010;
import pool from './db/pool.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

app.use(express.json());

app.get('/', (req, res) => {
    res.send('This is an Improve App');
})

app.get('/health-check', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running'});
});

app.use('/auth', authRoutes);
app.use('/users', userRoutes);

async function startServer() {
    try {
        await pool.query('SELECT NOW()');
        console.log('Database connection successful');
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error('Error starting server:', error);
        process.exit(1);
    }
}

startServer();