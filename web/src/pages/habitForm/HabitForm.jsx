import { useState } from 'react';
import { useNavigate } from 'react-router';
import apiClient from '../../api/client';

export default function HabitForm() {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('OTHER');
    const [weekdays, setWeekdays] = useState([]);
    const [trackingType, setTrackingType] = useState('BINARY');
    const [trackingUnitGoal, setTrackingUnitGoal] = useState(1);
    const [trackingUnit, setTrackingUnit] = useState('OTHER');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            await apiClient.post('/habits/create', {
                name,
                description,
                category,
                weekdays,
                trackingType,
                trackingUnitGoal: trackingType === 'NUMERIC' ? trackingUnitGoal : null,
                trackingUnit: trackingType === 'NUMERIC' ? trackingUnit : null,
            });
            navigate('/dashboard', {
                state: {
                    message: 'Habit created successfully.',
                }
            });
        } catch (error) {
            console.log(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <h2>Create a New Habit</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    >
                        <option value="HEALTH">Health</option>
                        <option value="LEARNING">Learning</option>
                        <option value="WORK">Work</option>
                        <option value="HOBBY">Hobby</option>
                        <option value="PRODUCTIVITY">Productivity</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="weekdays">Weekdays</label>
                    <input
                        type="checkbox"
                        id='monday'
                        value='Monday'
                        checked={weekdays.includes('MONDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'MONDAY'] : weekdays.filter((d) => d !== 'MONDAY'))}
                    />
                    <label htmlFor="monday">Monday</label>
                    <input
                        type="checkbox"
                        id='tuesday'
                        value='Tuesday'
                        checked={weekdays.includes('TUESDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'TUESDAY'] : weekdays.filter((d) => d !== 'TUESDAY'))}
                    />
                    <label htmlFor="tuesday">Tuesday</label>
                    <input
                        type="checkbox"
                        id='wednesday'
                        value='Wednesday'
                        checked={weekdays.includes('WEDNESDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'WEDNESDAY'] : weekdays.filter((d) => d !== 'WEDNESDAY'))}
                    />
                    <label htmlFor="wednesday">Wednesday</label>
                    <input
                        type="checkbox"
                        id='thursday'
                        value='Thursday'
                        checked={weekdays.includes('THURSDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'THURSDAY'] : weekdays.filter((d) => d !== 'THURSDAY'))}
                    />
                    <label htmlFor="thursday">Thursday</label>
                    <input
                        type="checkbox"
                        id='friday'
                        value='Friday'
                        checked={weekdays.includes('FRIDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'FRIDAY'] : weekdays.filter((d) => d !== 'FRIDAY'))}
                    />
                    <label htmlFor="friday">Friday</label>
                    <input
                        type="checkbox"
                        id='saturday'
                        value='Saturday'
                        checked={weekdays.includes('SATURDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'SATURDAY'] : weekdays.filter((d) => d !== 'SATURDAY'))}
                    />
                    <label htmlFor="saturday">Saturday</label>
                    <input
                        type="checkbox"
                        id='sunday'
                        value='Sunday'
                        checked={weekdays.includes('SUNDAY')}
                        onChange={(e) => setWeekdays(e.target.checked ? [...weekdays, 'SUNDAY'] : weekdays.filter((d) => d !== 'SUNDAY'))}
                    />
                    <label htmlFor="sunday">Sunday</label>
                </div>

                <div>
                    <label htmlFor="trackingType">Tracking Type</label>
                    <select
                        id="trackingType"
                        value={trackingType}
                        onChange={(e) => setTrackingType(e.target.value)}
                        required
                    >
                        <option value="BINARY">Binary</option>
                        <option value="NUMERIC">Numeric</option>
                    </select>
                </div>
                {trackingType === 'NUMERIC' && (
                    <>
                    <div>
                        <label htmlFor="trackingUnitGoal">Tracking Unit Goal</label>
                        <input
                            type="number"
                            id="trackingUnitGoal"
                            required={trackingType === 'NUMERIC'}
                            value={trackingUnitGoal}
                            onChange={(e) => setTrackingUnitGoal(parseInt(e.target.value))}
                            min="1"
                        />
                    </div>

                    <div>
                        <label htmlFor="trackingUnit">Tracking Unit</label>
                        <select
                            id="trackingUnit"
                            value={trackingUnit}
                            onChange={(e) => setTrackingUnit(e.target.value)}
                            required={trackingType === 'NUMERIC'}
                        >
                            <option value="MINUTES">Minutes</option>
                            <option value="HOURS">Hours</option>
                            <option value="TIMES">Times</option>
                            <option value="KILOMETERS">Kilometers</option>
                            <option value="PAGES">Pages</option>
                            <option value="OTHER">Other</option>
                        </select>
                    </div>
                </>
                )}

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Habit'}
                </button>
            </form>
        </div>
    )
}
