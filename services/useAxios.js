import axios from "axios";
import * as SecureStore from 'expo-secure-store';
import { useMemo } from "react";

const useAxios = () => {
    const axiosInstance = useMemo(() => {
        const instance = axios.create({
            baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
            timeout: 10000,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        });

        // Add request interceptor
        instance.interceptors.request.use(
            async (config) => {
                const token = await SecureStore.getItemAsync('authToken');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        return instance;
    }, []);

    return axiosInstance;
};

export default useAxios;
