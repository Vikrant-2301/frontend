"use client";

import React, { useState, useEffect, useContext, createContext } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
    const API_URL = `${API_BASE_URL}/auth`;

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('jwtToken') || sessionStorage.getItem('jwtToken');
            if (token) {
                await verifyToken(token);
            } else {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const verifyToken = async (token) => {
        try {
            const response = await axios.get(`${API_URL}/verify-token`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data.valid) {
                const email = localStorage.getItem('email') || sessionStorage.getItem('email');
                const role = localStorage.getItem('role') || sessionStorage.getItem('role');
                const userId = localStorage.getItem('userId') || sessionStorage.getItem('userId');
                const isVerified = localStorage.getItem('isVerified') || sessionStorage.getItem('isVerified');
                setUser({ 
                    email, 
                    role, 
                    token, 
                    userId,
                    isVerified: isVerified === 'true'
                });
            } else {
                logout();
            }
        } catch (err) {
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password, rememberMe = false) => {
        setLoading(true);
        try {
            const { data } = await axios.post(`${API_URL}/login`, { email, password });
            
            const storage = rememberMe ? localStorage : sessionStorage;
            storage.setItem('jwtToken', data.token);
            storage.setItem('email', data.email);
            storage.setItem('role', data.role);
            storage.setItem('userId', data.userId || '');
            storage.setItem('isVerified', (data.isVerified || false).toString());
            
            setUser({ 
                email: data.email, 
                role: data.role, 
                token: data.token, 
                userId: data.userId,
                isVerified: data.isVerified
            });
            
            if (!data.isVerified) {
                toast("Login successful, but your account is not verified. Some features may be limited.", { icon: '⚠️' });
            } else {
                toast.success("Login successful! Redirecting...");
            }
            
            router.push(data.role === 'admin' ? '/admin/dashboard' : '/dashboard');
        } catch (err) {
            // FIX: Improved error handling to provide more specific feedback to the user.
            const errorMessage = err.response?.data?.error || err.message || 'Login failed. Please check your credentials.';
            toast.error(errorMessage);
            throw new Error(errorMessage);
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
    
    const forgotPassword = async (email) => {
        try {
            await axios.post(`${API_URL}/forgot-password`, { email });
            toast.success('If an account exists, a reset link has been sent to your email.');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Password reset request failed');
            throw err;
        }
    };

    const value = { user, loading, error, login, logout, signup, forgotPassword };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);