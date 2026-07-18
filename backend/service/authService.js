import argon2 from 'argon2';
import pool from '../db/pool.js';
import { createAccessToken } from '../auth/accessToken.js';

export async function register(req, res) {
    try {
        const { email, password } = req.body;

        if (email === undefined || password === undefined) {
            return res.status(400).json({
                error: 'Missing required fields: email and password',
            });
        }

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                error: 'Invalid data type for email or password. Expected strings.',
            });
        }

        if (password.length === 0) {
            return res.status(400).json({
                error: 'Password cannot be empty',
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                error: 'Password must be at least 8 characters long',
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedEmail) {
            return res.status(400).json({
                error: 'Email cannot be empty',
            });
        }

        const passwordHash = await argon2.hash(password);

        const result = await pool.query(
            `INSERT INTO users (email, password_hash)
             VALUES ($1, $2)
             RETURNING id, email, created_at`,
            [normalizedEmail, passwordHash],
        );

        return res.status(201).json({
            message: 'User registered successfully',
            id: result.rows[0].id,
            email: result.rows[0].email,
            createdAt: result.rows[0].created_at,
        });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                error: 'Email already exists',
            });
        }

        console.error('Error registering user:', error);

        return res.status(500).json({
            error: 'Internal server error when registering user',
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (email === undefined || password === undefined) {
            return res.status(400).json({
                error: 'Missing required fields: email and password',
            });
        }

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                error: 'Invalid data type for email or password. Expected strings.',
            });
        }

        if (password.length === 0) {
            return res.status(400).json({
                error: 'Password cannot be empty',
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedEmail) {
            return res.status(400).json({
                error: 'Email cannot be empty',
            });
        }

        const result = await pool.query(
            `SELECT id, email, password_hash FROM users WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                error: 'Invalid email or password',
            });
        }

        const user = result.rows[0];

        if (await argon2.verify(user.password_hash, password)) {
            const accessToken = await createAccessToken(user.id);

            return res.status(200).json({
                message: 'Login successful',
                accessToken,
                user: {
                    id: user.id,
                    email: user.email,
                },
            });
        } else {
            return res.status(401).json({
                error: 'Invalid email or password',
            });
        }
    } catch (error) {
        console.error('Error during login:', error);

        return res.status(500).json({
            error: 'Internal server error during login',
        });
    }
}
