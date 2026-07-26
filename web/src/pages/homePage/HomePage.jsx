import { NavLink } from 'react-router';
import './homePage.css';
export default function HomePage() {
    return (
        <div className="homePageContainer">
            <h2>Welcome to the Improve App! Start improving today.</h2>
            <p>Improve App is designed to serve as your personal productivity assistant. It combines all tools needed in your day-to-day self improvement journey. Inside you will find:</p>
            <ul style={{ marginLeft: '20px', marginRight: '20px' }}>
                <li>Customizable habit tracking with statistics and dashboards to help you track your progress and consistency</li>
                <li>Workout log module with pre-built workout programs and exercise libraries. Workout module will suggest personalized workout plans based on your goals, preferences, training history and physical condition.</li>
                <li>Diet tracking and meal planning module with an option to create recipes, plan grocery shoppings. The module will suggest personalized meal plans based on your goals and preferences.</li>
                <li>Addiction quitting module to help you overcome whatever you're struggling with. All sensitive data is encrypted and stored securely.</li>
                <li>Option to set reminders and notifications to keep you on track with your goals.</li>
                <li>Groups module to connect you with others on similar journeys.</li>
                <li>Partnership module to share your self-improvement progress with a close friend or a partner with similar goals.</li>
            </ul>
            <NavLink className="ctaLinkToRegister" role="menuitem" to="/register">
                Join now and start your journey!
            </NavLink>
            <h3 style={{ textAlign: 'center' }}>Build better habits, one day at a time.</h3>
            <p>Improve App helps you stay focused on the small actions that create real progress. Track your goals, monitor your routines, and see how your daily choices add up over time.</p>
            <p>Whether you are improving your fitness, productivity, nutrition, recovery, or mindset, Improve App gives you one simple place to organize your journey.</p>
            <NavLink className="ctaLinkToRegister" role="menuitem" to="/register">
                Join now and start improving today.
            </NavLink>
        </div>
    );
}