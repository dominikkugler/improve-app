import { Navigate } from 'react-router';
import useAuth from '../auth/useAuth';

export default function DefaultRedirect() {
    const { user, isAuthLoading } = useAuth();

    if (isAuthLoading) {
        return <p>Loading...</p>
    }

    return (
        <Navigate to={user ? '/dashboard' : '/login'} replace />
    )
}