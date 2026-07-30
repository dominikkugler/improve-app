import { useState } from 'react';
import apiClient from '../api/client';
import { router } from 'expo-router';
import { Button, Text, TextInput, View } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [registerStatus, setRegisterStatus] = useState(null);
    
    const handleRegisterSubmit = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/register', {
        email: email,
        password: password
      });
      setRegisterStatus(response.data.message);
      router.replace('/login');
    } catch (error: any) {
      console.error('Error during registration:', error);
      setRegisterStatus(error.response?.data?.error ?? 'Registration failed');
    }
  }

  return (
    <ScreenContainer>
      <View>
        <Text>Join Improve App</Text>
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
        <Button title='Register' onPress={() => handleRegisterSubmit(email, password)} />
        {registerStatus && <Text>{registerStatus}</Text>}
        <Button title="Already have an account? Log in" onPress={() => router.push('/login')} />
      </View>
    </ScreenContainer>
  )
}
