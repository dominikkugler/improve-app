import apiClient from './api/client.js';

export async function completeBinaryHabit(habitId) {
    try {
        const response = await apiClient.post('/habitLogs/create/' + habitId);
        return response.data;
    } catch (error) {
        console.error('Error completing binary habit:', error);
        throw error;
    }
}

export async function createHabitProgressLog(habitId, trackingUnitCurrentValue) {
    try {
        const response = await apiClient.post('/habitLogs/create/' + habitId, {
            trackingUnitCurrentValue,
        });
        return response.data;
    } catch (error) {
        console.error('Error creating habit progress log:', error);
        throw error;
    }
}

export async function updateHabitProgressLog(logId, trackingUnitCurrentValue) {
    try {
        const response = await apiClient.patch('/habitLogs/' + logId, {
            trackingUnitCurrentValue,
        });
        return response.data;
    } catch (error) {
        console.error('Error updating habit progress log:', error);
        throw error;
    }
}

export async function saveNumericHabitProgress(habit, trackingUnitCurrentValue) {
    if (habit.log_id === null) {
        return createHabitProgressLog(habit.id, trackingUnitCurrentValue);
    }

    return updateHabitProgressLog(habit.log_id, trackingUnitCurrentValue);
}
