import pool from '../db/pool.js';

function isTodayValidForHabit(habitWeekdays) {
    const today = new Date();
    const dayOfWeek = today.toLocaleString('en-US', { weekday: 'long' }).toUpperCase();
    return habitWeekdays.includes(dayOfWeek);
}

export async function createHabitLog(req, res) {
    const habitId = req.params.id;
    const userId = req.user.id;
    let habit;

    // lookup the habit
    try {
        const result = await pool.query(
            'SELECT * FROM habits WHERE id = $1 AND user_id = $2',
            [habitId, userId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Habit not found or this habit does not belong to the user' });
        }
        habit = result.rows[0];

        if (!isTodayValidForHabit(habit.weekdays)) {
            return res.status(400).json({ error: 'Today is not a valid day for this habit' });
        }
    } catch (error) {
        console.error('Error occurred while fetching habit:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }


    const { trackingUnitCurrentValue = null, notes = null } = req.body ?? {};

    if (habit.tracking_type === 'NUMERIC' && trackingUnitCurrentValue === null) {
        return res.status(400).json({ error: 'trackingUnitCurrentValue is required for numeric habits' });
    }

    // validate trackingUnitCurrentValue
    if (trackingUnitCurrentValue !== null && trackingUnitCurrentValue < 0) {
        return res.status(400).json({ error: 'trackingUnitCurrentValue must be >= 0' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO habit_logs (habit_id, log_date, tracking_unit_current_value, notes) VALUES ($1, $2, $3, $4) RETURNING *',
            // Use the current date for log_date
            [habitId, new Date(), trackingUnitCurrentValue, notes]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error occurred while creating habit log:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function updateHabitLog(req, res) {
    const habitLogId = req.params.id;
    const userId = req.user.id;

    // lookup the habit log and ensure it belongs to the user
    try {
        const result = await pool.query(
            'SELECT * FROM habit_logs WHERE id = $1 AND habit_id IN (SELECT id FROM habits WHERE user_id = $2)',
            [habitLogId, userId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Habit log not found or this log does not belong to the user' });
        }
    } catch (error) {
        console.error('Error occurred while fetching habit log:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }

    const { trackingUnitCurrentValue, notes } = req.body;

    // validate trackingUnitCurrentValue
    if (trackingUnitCurrentValue < 0) {
        return res.status(400).json({ error: 'trackingUnitCurrentValue must be >= 0' });
    }

    try {
        const result = await pool.query(
            'UPDATE habit_logs SET tracking_unit_current_value = $1, notes = $2 WHERE id = $3 RETURNING *',
            [trackingUnitCurrentValue, notes, habitLogId]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error occurred while updating habit log:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export async function getHabitLogsByHabitId(req, res) {
    const habitId = req.params.id;
    const userId = req.user.id;

    try {
        const result = await pool.query(
            'SELECT * FROM habits WHERE id = $1 AND user_id = $2',
            [habitId, userId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Habit not found or this habit does not belong to the user' });
        }
    } catch (error) {
        console.error('Error occurred while fetching habit:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }

    try {
        const result = await pool.query(
            'SELECT * FROM habit_logs WHERE habit_id = $1 ORDER BY log_date DESC',
            [habitId]
        );
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error occurred while fetching habit logs:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

// this will be useful in the dashboard view to solve n+1 queries when fetching all habits and their logs
export async function getAllMyHabitLogs(req, res) {
    const userId = req.user.id;

    try {
        const result = await pool.query(
            `SELECT hl.* FROM habit_logs hl
            JOIN habits h ON hl.habit_id = h.id
            WHERE h.user_id = $1
        `, [userId]);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error occurred while fetching all habit logs for user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

