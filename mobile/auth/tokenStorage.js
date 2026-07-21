import * as SecureStore from 'expo-secure-store';

const REFRESH_TOKEN_KEY = 'refreshToken';

export function saveRefreshToken(token) {
  return SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
}

export function getRefreshToken() {
  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
}

export function deleteRefreshToken() {
  return SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
}