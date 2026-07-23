import useAuth from "../../auth/useAuth";
import { Text } from "react-native";
import ScreenContainer from "../../components/ScreenContainer";

export default function Profile() {
    const { user } = useAuth();

    return (
        <ScreenContainer>
            <Text>Profile</Text>
            <Text>Id: {user?.id}</Text>
            <Text>Email: {user?.email}</Text>
        </ScreenContainer>
    )
}
