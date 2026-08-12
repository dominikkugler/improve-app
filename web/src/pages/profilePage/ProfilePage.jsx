import useAuth from '../../../auth/useAuth';

export default function ProfilePage() {
    const { user } = useAuth();
    return (
        <>
            <h2>Profile</h2>
            <p>This is your profile page.</p>
            <p>Email: {user.email}</p>
        </>
    )
}