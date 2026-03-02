import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import useAxios from "../services/useAxios"
import * as SecureStore from 'expo-secure-store';

// Create the UserContext
const UserContext = createContext();

// Create a provider component
export const UserProvider = ({ children }) => {
    const axiosInstance = useAxios();
    const [user, setUser] = useState(null);
    const [authChecked, setAuthChecked] = useState(true);

  // Restore user session on app load
    useEffect(() => {
        const restoreSession = async () => {
            try {
                const token = await SecureStore.getItemAsync('authToken');

                //  console.log('token generated', token)

                if (token) {
                    const response = await axiosInstance.get('/api/user'); 
                    // console.log('response', response.data)
                    setUser(response.data.user);
                }
            } catch (err) {
                console.log("Session restore failed:", err.message);
            } finally {
                setAuthChecked(true);
            }
        };

        restoreSession();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await axios.post(`${process.env.EXPO_PUBLIC_API_BASE_URL}/api/mobile-login`, { email, password });

            if (response?.data) {
                const { token, user } = response.data;

                // Save token securely
                await SecureStore.setItemAsync('authToken', token);

                setUser(user);
                setAuthChecked(true);
            }
            // return response.data;
        } catch (error) {
            if (error.response && error.response.status === 422) {
                const errors = error.response.data.errors;
                const messages = Object.values(errors).flat().join(' ');
                throw new Error(messages);
            } else if (error.response && error.response.data.message) {
                throw new Error(error.response.data.message);
            } else {
                throw new Error(error.message || 'An unknown error occurred.');
            }
        }
    };

    const logout = async () => {
        try {
            await axiosInstance.post("/api/mobile-logout"); // Revoke token on backend

            // Delete token from local storage
            await SecureStore.deleteItemAsync("authToken");

            setUser(null);
            
        } catch (error) {
            console.warn("Logout failed on server:", error.message);
        }
    };

    return (
        <UserContext.Provider value={{ user, login, logout, authChecked }}>
            {children}
        </UserContext.Provider>
    );
};

// Custom hook to use the UserContext
export const useUser = () => {
    return useContext(UserContext);
};