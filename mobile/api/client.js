import {create} from 'axios';

const apiClient = create({
    baseURL: process.env.EXPO_PUBLIC_API_URL,
});

export default apiClient;