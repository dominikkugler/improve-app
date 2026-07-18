import {verifyAccessToken} from '../auth/accessToken.js';
import pool from '../db/pool.js';

export async function getAllUsers(req, res) {
    try {
        const result = await pool.query(
            'SELECT id, email, created_at FROM users'
        );

        const users = result.rows.map((user) => ({
            id: user.id,
            email: user.email,
            createdAt: user.created_at,
        }));

        return res.status(200).json({ users });
        
    } catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).json({
            error: 'Internal server error when fetching users',
        });
    }
}

export async function getMyUser(req, res) {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            'SELECT id, email, created_at FROM users WHERE id = $1',
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'User not found',
            });
        }

        const user = result.rows[0];

        return res.status(200).json({
            id: user.id,
            email: user.email,
            createdAt: user.created_at,
        });
    } catch (error) {
        console.error('Error fetching user:', error);
        return res.status(500).json({
            error: 'Internal server error when fetching user',
        });
    }
}