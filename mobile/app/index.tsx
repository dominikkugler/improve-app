import { Button, Text, View, TextInput } from "react-native";
import { useState } from 'react';
import apiClient from '../api/client';

export default function Index() {
  const [page, setPage] = useState('home');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState('')
  const [registerStatus, setRegisterStatus] = useState('')

  const changePage = (newPage: string) => {
    setEmail('');
    setPassword('');
    setLoginStatus('');
    setPage(newPage);
  }

  const handleLoginSubmit = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/login', {
        email: email,
        password: password
      });
      setLoginStatus(response.data.message);
    } catch (error: any) {
      console.error('Error during login:', error);
      setLoginStatus(error.response?.data?.error ?? 'Login failed');
    }
  }

  const handleRegisterSubmit = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/register', {
        email: email,
        password: password
      });
      setRegisterStatus(response.data.message);
    } catch (error: any) {
      console.error('Error during registration:', error);
      setRegisterStatus(error.response?.data?.error ?? 'Registration failed');
    }
  }

  const renderLoginPage = () => {
    return (
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
          <Text>Login</Text>
          <Text>Email:</Text>
          <TextInput 
            value={email}
            placeholder="Email"
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Text>Password:</Text>
          <TextInput 
            value={password}
            placeholder="Password"
            onChangeText={setPassword}
            secureTextEntry
          />
          <Button title='Login' onPress={() => handleLoginSubmit(email, password)} />
          {loginStatus && <Text>{loginStatus}</Text>}
      </View>
    )
  }

  const renderRegisterPage = () => {
    return (
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
          <Text>Join Improve App</Text>
          <Text>Email:</Text>
          <TextInput 
            value={email}
            placeholder="Email"
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Text>Password:</Text>
          <TextInput 
            value={password}
            placeholder="Password"
            onChangeText={setPassword}
            secureTextEntry
          />
          <Button title='Register' onPress={() => handleRegisterSubmit(email, password)} />
          {registerStatus && <Text>{registerStatus}</Text>}
      </View>
    )
  }
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
      }}
    >
      <Text>Welcome to Improve App.</Text>
      <Button title='Home' onPress={() => changePage('home')} />
      <Button title='Login' onPress={() => changePage('login')} />
      <Button title='Register' onPress={() => changePage('register')} />

      {page === 'home' && <Text>Welcome to the Improve App!</Text>}
      {page === 'login' && renderLoginPage()}
      {page === 'register' && renderRegisterPage()}
    </View>
  );
}
