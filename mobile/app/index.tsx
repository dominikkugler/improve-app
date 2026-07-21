import { Button, Text, View, TextInput } from "react-native";
import { useState, useEffect, useRef } from 'react';
import apiClient from '../api/client';
import { User } from '../types/user';
import { saveRefreshToken, getRefreshToken, deleteRefreshToken } from '../auth/tokenStorage';

export default function Index() {

  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const [page, setPage] = useState('home');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState('');
  const [registerStatus, setRegisterStatus] = useState('');

  const didRestoreSession = useRef(false);

  useEffect(() => {
    if (didRestoreSession.current) {
      return;
    }

    didRestoreSession.current = true;

    async function restoreSession() {
      try {
        const storedRefreshToken = await getRefreshToken();

        if (!storedRefreshToken) {
          return;
        }

        const refreshResponse = await apiClient.post('/auth/mobile/refresh', {
          refreshToken: storedRefreshToken,
        });

        const newAccessToken = refreshResponse.data.accessToken;
        const newRefreshToken = refreshResponse.data.refreshToken;

        await saveRefreshToken(newRefreshToken);
        setAccessToken(newAccessToken);

        const userResponse = await apiClient.get('/users/me', {
          headers: {
            Authorization: `Bearer ${newAccessToken}`,
          },
        });

        setUser(userResponse.data);
      } catch (error) {
        console.error('Could not restore session:', error);
        await deleteRefreshToken();
        setAccessToken(null);
        setUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    }

    restoreSession();
  }, []);

  const changePage = (newPage: string) => {
    setEmail('');
    setPassword('');
    setLoginStatus('');
    setPage(newPage);
  }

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

  const handleLogout = async () => {
    try {
      const refreshToken = await getRefreshToken();

      if (refreshToken) {
        await apiClient.post('/auth/mobile/logout', {
          refreshToken,
        });
      }
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      await deleteRefreshToken();
      setAccessToken(null);
      setUser(null);
      setPage('home');
    }
  };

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
      {accessToken && user && (
        <>
        <Text>Welcome back, {user.email}!</Text>
        <Button title='See your profile' onPress={() => changePage('profile')} />
        <Button title='Logout' onPress={() => handleLogout()} />
        </>
      )}
      {isAuthLoading ? (
        <Text>Loading...</Text>
      ) : (
        <>
          {page === 'home' && <Text>Welcome to the Improve App!</Text>}
          {page === 'login' && renderLoginPage()}
          {page === 'register' && renderRegisterPage()}
        </>
      )}
      {!accessToken && !isAuthLoading && (
        <>
        <Button title='Home' onPress={() => changePage('home')} />
        <Button title='Login' onPress={() => changePage('login')} />
        <Button title='Register' onPress={() => changePage('register')} />
        </>
      )}
      {accessToken && user && page === 'profile' && (
        <View>
          <Text>User Profile</Text>
          <Text>Email: {user.email}</Text>
          <Button title='Back to Home' onPress={() => changePage('home')} />
        </View>
      )}
    </View>
  );
}
