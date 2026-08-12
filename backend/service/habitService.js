import pool from '../db/pool.js';

export async function createHabit(req, res) {
    const { name, description, category, trackingType, trackingUnit, trackingUnitGoal, weekdays } = req.body;
    const userId = req.user.id;

    if (name === undefined) return res.status(400).json({ error: 'Name is required' });
    if (typeof name !== 'string') return res.status(400).json({ error: 'Name must be a string' });
    const trimmedName = name.trim();
    if (trimmedName.length === 0) return res.status(400).json({ error: 'Name cannot be empty' });
    if (trimmedName.length > 255) return res.status(400).json({ error: 'Name cannot exceed 255 characters' });

    if (trackingType === 'NUMERIC' && (!trackingUnit || !trackingUnitGoal)) {
        return res.status(400).json({
            error: 'Tracking unit and goal are required for numeric tracking type',
        });
    }

    if (trackingType === 'BINARY' && (trackingUnit || trackingUnitGoal)) {
        return res.status(400).json({
            error: 'Tracking unit and goal should not be provided for binary tracking type',
        });
    }

    if (!Array.isArray(weekdays) || weekdays.length === 0) {
        return res.status(400).json({ error: 'Weekdays must be a non-empty array' });
    }

    if (new Set(weekdays).size !== weekdays.length) {
        return res.status(400).json({ error: 'Weekdays cannot contain duplicates' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO habits (user_id, name, description, category, tracking_type, tracking_unit, tracking_unit_goal, weekdays) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
            [userId, trimmedName, description, category, trackingType, trackingUnit, trackingUnitGoal, weekdays]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error creating habit:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function getAllMyHabits(req, res) {
    const userId = req.user.id;

    try {
        const result = await pool.query(
            'SELECT * FROM habits WHERE user_id = $1',
            [userId]
        );
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching habits:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function getHabitById(req, res) {
    const userId = req.user.id;
    const habitId = req.params.id;

    try {
        const result = await pool.query(
            'SELECT * FROM habits WHERE id = $1 AND user_id = $2',
            [habitId, userId]
        );
        if (result.rows.length === 0) {
            return res.status(403).json({ error: 'Habit not found or doesn\'t belong to you' });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error fetching habit:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function updateHabit(req, res) {
    const userId = req.user.id;
    const habitId = req.params.id;
    const { name, description, category, trackingType, trackingUnit, trackingUnitGoal, weekdays } = req.body;

    if (name === undefined) return res.status(400).json({ error: 'Name is required' });
    if (typeof name !== 'string') return res.status(400).json({ error: 'Name must be a string' });
    const trimmedName = name.trim();
    if (trimmedName.length === 0) return res.status(400).json({ error: 'Name cannot be empty' });
    if (trimmedName.length > 255) return res.status(400).json({ error: 'Name cannot exceed 255 characters' });

    if (trackingType === 'NUMERIC' && (!trackingUnit || !trackingUnitGoal)) {
        return res.status(400).json({
            error: 'Tracking unit and goal are required for numeric tracking type',
        });
    }

    if (trackingType === 'BINARY' && (trackingUnit || trackingUnitGoal)) {
        return res.status(400).json({
            error: 'Tracking unit and goal should not be provided for binary tracking type',
        });
    }

    if (!Array.isArray(weekdays) || weekdays.length === 0) {
        return res.status(400).json({ error: 'Weekdays must be a non-empty array' });
    }

    if (new Set(weekdays).size !== weekdays.length) {
        return res.status(400).json({ error: 'Weekdays cannot contain duplicates' });
    }

    try {
        const result = await pool.query(
            'UPDATE habits SET name = $1, description = $2, category = $3, tracking_type = $4, tracking_unit = $5, tracking_unit_goal = $6, weekdays = $7, updated_at = NOW() WHERE id = $8 AND user_id = $9 RETURNING *',
            [name, description, category, trackingType, trackingUnit, trackingUnitGoal, weekdays, habitId, userId]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error updating habit:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function archiveHabit(req, res) {
    const userId = req.user.id;
    const habitId = req.params.id;

    // check if the habit belongs to the user
    // check if the habit is already archived
    try {
        const habitResult = await pool.query(
            'SELECT * FROM habits WHERE id = $1 AND user_id = $2',
            [habitId, userId]
        );
        if (habitResult.rows.length === 0) {
            return res.status(404).json({ error: 'Habit not found' });
        }
        if (habitResult.rows[0].is_archived) {
            return res.status(400).json({ error: 'Habit is already archived' });
        }
    } catch (error) {
        console.error('Error checking habit ownership:', error);
        res.status(500).json({ error: 'Internal server error' });
    }

    try {
        const result = await pool.query(
            'UPDATE habits SET is_archived = TRUE, updated_at = NOW() WHERE id = $1 AND user_id = $2 RETURNING *',
            [habitId, userId]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error archiving habit:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function restoreHabit(req, res) {
    const userId = req.user.id;
    const habitId = req.params.id;

    // check if the habit belongs to the user
    // check if the habit is already active
    try {
        const habitResult = await pool.query(
            'SELECT * FROM habits WHERE id = $1 AND user_id = $2',
            [habitId, userId]
        );
        if (habitResult.rows.length === 0) {
            return res.status(404).json({ error: 'Habit not found' });
        }
        if (!habitResult.rows[0].is_archived) {
            return res.status(400).json({ error: 'Habit is already restored' });
        }
    } catch (error) {
        console.error('Error checking habit ownership:', error);
        res.status(500).json({ error: 'Internal server error' });
    }

    try {
        const result = await pool.query(
            'UPDATE habits SET is_archived = FALSE, updated_at = NOW() WHERE id = $1 AND user_id = $2 RETURNING *',
            [habitId, userId]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error restoring habit:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function getTodayHabits(req, res) {
    const userId = req.user.id;
    const today = new Date();
    const dayOfWeek = today.toLocaleString('en-US', { weekday: 'long' }).toUpperCase();

    try {
        const result = await pool.query(
            `SELECT
            h.*,
            CASE
                WHEN h.tracking_type = 'BINARY' THEN hl.id IS NOT NULL
                WHEN h.tracking_type = 'NUMERIC' THEN COALESCE(hl.tracking_unit_current_value, 0) >= h.tracking_unit_goal
                ELSE false
            END AS completed,
            hl.id AS log_id,
            hl.tracking_unit_current_value AS current_value,
            hl.notes
            FROM habits h
            LEFT JOIN habit_logs hl
            ON hl.habit_id = h.id
            AND hl.log_date = CURRENT_DATE
            WHERE h.user_id = $1
            AND h.is_archived = false
            AND $2 = ANY(h.weekdays)
            ORDER BY h.created_at ASC;`,
            [userId, dayOfWeek]
        );
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching today\'s habits:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

