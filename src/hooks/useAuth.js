"use client";

import React, { useState, useEffect, useContext, createContext } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // ... (rest of the state)

    // FIX: This logic now correctly switches between local and production backend URLs.
    const isDevelopment = process.env.NODE_ENV === 'development';
    const API_BASE_URL = isDevelopment 
        ? 'http://localhost:8000/api/v1' 
        : process.env.NEXT_PUBLIC_API_BASE_URL;
    const API_URL = `${API_BASE_URL}/auth`;

    // ... (rest of the file is the same as the previous correct version)
    // The useEffect, verifyToken, login, logout, etc., functions remain the same.
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('jwtToken') || sessionStorage.getItem('jwtToken');
            const email = localStorage.getItem('email') || sessionStorage.getItem('email');
            const role = localStorage.getItem('role') || sessionStorage.getItem('role');
            const userId = localStorage.getItem('userId') || sessionStorage.getItem('userId');
            
            if (token && email && role) {
                setUser({ email, role, token, userId });
                await verifyToken(token);
            } else {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);
    
    const verifyToken = async (token) => {
        try {
            await axios.get(`${API_URL}/verify-token`, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (err) {
            console.error('Token verification failed:', err);
            if (err.response && [401, 403, 404].includes(err.response.status)) {
                logout();
            }
        } finally {
            setLoading(false);
        }
    };
    const login = async (email, password, rememberMe = false) => {
        setLoading(true);
        try {
            const { data } = await axios.post(`${API_URL}/login`, { email, password });
            
            const storage = rememberMe ? localStorage : sessionStorage;
            storage.setItem('jwtToken', data.jwtToken);
            storage.setItem('email', data.email);
            storage.setItem('role', data.role);
            storage.setItem('userId', data.userId || '');
            
            setUser({ email: data.email, role: data.role, token: data.jwtToken, userId: data.userId });
            router.push(data.role === 'admin' ? '/admin/dashboard' : '/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Login failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.clear();
        sessionStorage.clear();
        setUser(null);
        router.push('/auth/login');
    };
    
    const signup = async (userData) => {
        try {
            await axios.post(`${API_URL}/signup`, userData);
            toast.success('Account created successfully!');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Signup failed');
            throw err;
        }
    };
    
    const resetPassword = async (email) => {
        try {
            await axios.post(`${API_URL}/reset-password`, { email });
            toast.success('Password reset instructions sent to your email');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Password reset request failed');
            throw err;
        }
    };

    const value = { user, loading, login, logout, signup, resetPassword };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);