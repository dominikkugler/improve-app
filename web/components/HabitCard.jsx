import { useEffect, useState } from 'react';
import { completeBinaryHabit, saveNumericHabitProgress } from '../src/helpers.js';

export default function HabitCard({ habit, onHabitChanged }) {
    const [progressValue, setProgressValue] = useState(habit.current_value ?? '');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setProgressValue(habit.current_value ?? '');
    }, [habit.current_value]);

    async function handleCompleteBinaryHabit() {
        setIsSaving(true);

        try {
            await completeBinaryHabit(habit.id);
            onHabitChanged();
        } finally {
            setIsSaving(false);
        }
    }

    async function handleSaveNumericProgress(event) {
        event.preventDefault();

        const numericValue = Number(progressValue);

        if (!Number.isFinite(numericValue) || numericValue < 0) {
            return;
        }

        setIsSaving(true);

        try {
            await saveNumericHabitProgress(habit, numericValue);
            onHabitChanged();
        } finally {
            setIsSaving(false);
        }
    }

    async function handleCompleteNumericHabit() {
        setIsSaving(true);

        try {
            await saveNumericHabitProgress(habit, habit.tracking_unit_goal);
            onHabitChanged();
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div>
            <h4>{habit.name}</h4>
            <p>{habit.category}</p>
            <p>{habit.description}</p>
            {habit.completed && <p>Completed today</p>}
            {!habit.completed && <p>Not completed today</p>}
            {habit.tracking_type === 'NUMERIC' && (
                <>
                <p>Goal: {habit.tracking_unit_goal} {habit.tracking_unit}</p>
                <p>Current progress: {habit.current_value ?? 0}</p>
                <form onSubmit={handleSaveNumericProgress}>
                    <input
                        type="number"
                        min="0"
                        value={progressValue}
                        onChange={(event) => setProgressValue(event.target.value)}
                    />
                    {habit.log_id === null && (
                        <button type="submit" disabled={isSaving}>Log Progress</button>
                    )}
                    {habit.log_id !== null && (
                        <button type="submit" disabled={isSaving}>Update Progress</button>
                    )}
                    <button
                        type="button"
                        disabled={isSaving}
                        onClick={handleCompleteNumericHabit}
                    >
                        Set to goal
                    </button>
                </form>
                </>
            )}
            {habit.tracking_type === 'BINARY' && habit.log_id === null && (
                <button disabled={isSaving} onClick={handleCompleteBinaryHabit}>Mark as Completed</button>
            )}
        </div>
    )
}
