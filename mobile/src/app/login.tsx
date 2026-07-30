import { useState } from 'react';
import apiClient from '../api/client';
import useAuth from '../auth/useAuth';
import { saveRefreshToken } from '../auth/tokenStorage';
import { router } from 'expo-router';
import { Button, Text, TextInput, View } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';

export default function Login() {
    const { setAccessToken, setUser } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginStatus, setLoginStatus] = useState('');

    const handleLoginSubmit = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/mobile/login', {
        email: email,
        password: password
      });
      setAccessToken(response.data.accessToken);
      await saveRefreshToken(response.data.refreshToken);
      setUser(response.data.user);
      setLoginStatus(response.data.message);
      router.replace('/dashboard');
    } catch (error: any) {
      console.error('Error during login:', error);
      setLoginStatus(error.response?.data?.error ?? 'Login failed');
    }
  }

    return (
        <ScreenContainer>
          <View>
            <Text>Login</Text>
            <Text>Email</Text>
            <TextInput 
                value={email}
                placeholder="Email"
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            <Text>Password</Text>
            <TextInput 
                value={password}
                placeholder="Password"
                onChangeText={setPassword}
                secureTextEntry
            />
            <Button title='Login' onPress={() => handleLoginSubmit(email, password)} />
            {loginStatus && <Text>{loginStatus}</Text>}
            <Button title="Don't have an account? Join Improve App" onPress={() => router.push('/register')} />
          </View>
        </ScreenContainer>
    )

}

