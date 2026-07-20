import { Button, Text, View, TextInput } from "react-native";
import { useState } from 'react';

export default function Index() {
  const [page, setPage] = useState('home');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (email: string, password: string) => {
    console.log('Login submitted:', { email, password });
  }

  const handleRegisterSubmit = (email: string, password: string) => {
    console.log('Register submitted:', { email, password });
  }

  const renderLoginPage = () => {
    return (
      <View
        style={{
          flex: 1,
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
      </View>
    )
  }

  const renderRegisterPage = () => {
    return (
      <View
        style={{
          flex: 1,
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
      </View>
    )
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Welcome to Improve App.</Text>
      <Button title='Home' onPress={() => setPage('home')} />
      <Button title='Login' onPress={() => setPage('login')} />
      <Button title='Register' onPress={() => setPage('register')} />

      {page === 'home' && <Text>Welcome to the Improve App!</Text>}
      {page === 'login' && renderLoginPage()}
      {page === 'register' && renderRegisterPage()}
    </View>
  );
}
