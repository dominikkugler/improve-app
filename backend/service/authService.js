import argon2 from 'argon2';
import pool from '../db/pool.js';
import { createAccessToken } from '../auth/accessToken.js';
import { generateRefreshToken, hashRefreshToken } from '../auth/refreshToken.js';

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
             RETURNING id, email, role, created_at`,
            [normalizedEmail, passwordHash],
        );

        return res.status(201).json({
            message: 'User registered successfully',
            id: result.rows[0].id,
            email: result.rows[0].email,
            createdAt: result.rows[0].created_at,
            role: result.rows[0].role,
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

export async function loginMobile(req, res) {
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
            `SELECT id, email, password_hash, role FROM users WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                error: 'Invalid email or password',
            });
        }

        const user = result.rows[0];

        if (await argon2.verify(user.password_hash, password)) {
            const accessToken = await createAccessToken(user.id, user.role);
            const rawRefreshToken = generateRefreshToken();
            const hashedRefreshToken = hashRefreshToken(rawRefreshToken);
            const refreshTokenExpDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now

            await pool.query(
                'INSERT INTO sessions (user_id, refresh_token_hash, expires_at) VALUES ($1, $2, $3)',
                [user.id, hashedRefreshToken, refreshTokenExpDate]
            );
            return res.status(200).json({
                message: 'Login successful',
                accessToken,
                refreshToken: rawRefreshToken,
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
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

export async function webLogin(req, res) {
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
            `SELECT id, email, password_hash, role FROM users WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                error: 'Invalid email or password',
            });
        }

        const user = result.rows[0];

        if (await argon2.verify(user.password_hash, password)) {
            const accessToken = await createAccessToken(user.id, user.role);
            const rawRefreshToken = generateRefreshToken();
            const hashedRefreshToken = hashRefreshToken(rawRefreshToken);
            const refreshTokenExpDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now

            await pool.query(
                'INSERT INTO sessions (user_id, refresh_token_hash, expires_at) VALUES ($1, $2, $3)',
                [user.id, hashedRefreshToken, refreshTokenExpDate]
            );
            res.cookie('refreshToken', rawRefreshToken, {
                httpOnly: true,
                secure: false, // this should be true in production applications, when using HTTPS
                sameSite: 'lax',
                path: '/auth/web',
                maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
            })
            return res.status(200).json({
                message: 'Login successful',
                accessToken,
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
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

export async function webLogout(req, res) {
    const refreshToken = req.cookies?.refreshToken;

    try {
        if (typeof refreshToken === 'string' && refreshToken.length > 0) {
        const refreshTokenHash = hashRefreshToken(refreshToken);

        await pool.query(
            `UPDATE sessions
            SET revoked_at = NOW()
            WHERE refresh_token_hash = $1
            AND revoked_at IS NULL`,
            [refreshTokenHash],
        );
        }

        clearRefreshCookie(res);

        return res.status(204).send();
    } catch (error) {
        console.error('Error during web logout:', error);

        return res.status(500).json({
        error: 'Internal server error during logout',
        });
    }
    }

export async function logoutMobile(req, res) {
    const { refreshToken } = req.body;

    if (typeof refreshToken !== 'string' || refreshToken.length === 0) {
        return res.status(400).json({
            error: 'refreshToken must be a non-empty string',
        });
    }

    const hashedRefreshTokenToRevoke = hashRefreshToken(refreshToken);

    try {
        await pool.query(
            'UPDATE sessions SET revoked_at = NOW() WHERE refresh_token_hash = $1 AND revoked_at IS NULL',
            [hashedRefreshTokenToRevoke]
        );

        return res.status(204).send(); 
    } catch (error) {
        console.error('Error during logout:', error);
        return res.status(500).json({
            error: 'Internal server error during logout',
        });
    }
}

export async function logoutAll(req, res) {
    const userId = req.user.id;

    try {
        await pool.query(
            'UPDATE sessions SET revoked_at = NOW() WHERE user_id = $1 AND revoked_at IS NULL',
            [userId]
        );
        return res.status(204).send();
    } catch (error) {
        console.error('Error during logout all:', error);
        return res.status(500).json({
            error: 'Internal server error during logout all',
        });
    }
}

export async function refreshMobile(req, res) {
    const { refreshToken } = req.body;

    if (
        typeof refreshToken !== 'string' ||
        refreshToken.length === 0
    ) {
        return res.status(400).json({
            error: 'refreshToken must be a non-empty string',
        });
    }

    const submittedTokenHash = hashRefreshToken(refreshToken);
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const result = await client.query(
            `SELECT id, user_id, expires_at, revoked_at
             FROM sessions
             WHERE refresh_token_hash = $1
             FOR UPDATE`,
            [submittedTokenHash],
        );

        if (result.rows.length === 0) {
            await client.query('ROLLBACK');

            return res.status(401).json({
                error: 'Invalid or expired refresh token',
            });
        }

        const session = result.rows[0];

        if (
            session.revoked_at !== null ||
            new Date(session.expires_at) <= new Date()
        ) {
            await client.query('ROLLBACK');

            return res.status(401).json({
                error: 'Invalid or expired refresh token',
            });
        }

        const sessionUser = await client.query(
            `SELECT id, email, role FROM users WHERE id = $1`,
            [session.user_id]
        );

        const newAccessToken = await createAccessToken(session.user_id, sessionUser.rows[0].role);

        const newRefreshToken = generateRefreshToken();
        const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

        const newExpiresAt = new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000,
        );

        await client.query(
            `UPDATE sessions
             SET refresh_token_hash = $1,
                 expires_at = $2
             WHERE id = $3`,
            [newRefreshTokenHash, newExpiresAt, session.id],
        );

        await client.query('COMMIT');

        return res.status(200).json({
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error refreshing token:', error);

        return res.status(500).json({
            error: 'Internal server error during token refresh',
        });
    } finally {
        client.release();
    }
}

export async function webRefresh(req, res) {
    const refreshToken = req.cookies?.refreshToken;

    if (
        typeof refreshToken !== 'string' ||
        refreshToken.length === 0
    ) {
        clearRefreshCookie(res);
        return res.status(401).json({
            error: 'refreshToken must be a non-empty string',
        });
    }

    const submittedTokenHash = hashRefreshToken(refreshToken);
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const result = await client.query(
            `SELECT id, user_id, expires_at, revoked_at
             FROM sessions
             WHERE refresh_token_hash = $1
             FOR UPDATE`,
            [submittedTokenHash],
        );

        if (result.rows.length === 0) {
            await client.query('ROLLBACK');
            clearRefreshCookie(res);
            return res.status(401).json({
                error: 'Invalid or expired refresh token',
            });
        }

        const session = result.rows[0];

        if (
            session.revoked_at !== null ||
            new Date(session.expires_at) <= new Date()
        ) {
            await client.query('ROLLBACK');
            clearRefreshCookie(res);
            return res.status(401).json({
                error: 'Invalid or expired refresh token',
            });
        }

        const sessionUser = await client.query(
            `SELECT id, email, role FROM users WHERE id = $1`,
            [session.user_id]
        );

        const newAccessToken = await createAccessToken(session.user_id, sessionUser.rows[0].role);

        const newRefreshToken = generateRefreshToken();
        const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

        const newExpiresAt = new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000,
        );

        await client.query(
            `UPDATE sessions
             SET refresh_token_hash = $1,
                 expires_at = $2
             WHERE id = $3`,
            [newRefreshTokenHash, newExpiresAt, session.id],
        );

        await client.query('COMMIT');
        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: false, // this should be true in production applications, when using HTTPS
            sameSite: 'lax',
            path: '/auth/web',
            maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        })
        return res.status(200).json({
            accessToken: newAccessToken,
        });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error refreshing token:', error);

        return res.status(500).json({
            error: 'Internal server error during token refresh',
        });
    } finally {
        client.release();
    }
}

const clearRefreshCookie = (res) => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    path: '/auth/web',
  });
};