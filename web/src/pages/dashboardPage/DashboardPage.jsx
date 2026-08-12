import { useState, useEffect } from 'react';
import apiClient from '../../api/client';
import { NavLink } from 'react-router';
import HabitCard from '../../../components/HabitCard';

export default function DashboardPage() {
    const [todaysHabits, setTodaysHabits] = useState([]);

    async function fetchTodaysHabits() {
        try {
            const response = await apiClient.get('/habits/today');
            setTodaysHabits(response.data);
        } catch (error) {
            console.error('Error fetching today\'s habits:', error);
        }
    };

    useEffect(() => {
        fetchTodaysHabits();
    }, []);

    return (
        <div>
            <h2>There will be a main auth dashboard here</h2>
            {todaysHabits.length > 0 ? (
                <div>
                    {todaysHabits.map((habit) => (
                        <HabitCard
                            key={habit.id}
                            habit={habit}
                            onHabitChanged={fetchTodaysHabits}
                        />
                    ))}
                </div>
            ) : (
                <p>No habits for today.</p>
            )}
            <NavLink to="/new-habit">Create a new habit</NavLink>
        </div>
    );
}
