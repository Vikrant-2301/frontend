// src/hooks/useAuth.js

"use client";

import React, { useState, useEffect, useContext, createContext } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'sonner';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const isDev = process.env.NODE_ENV === 'development';
    const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        (isDev ? "http://localhost:8000/api/v1" : "https://backend-09d7.onrender.com/api/v1");
    const API_URL = `${API_BASE_URL}/auth`;

    const fetchAndSetUser = async (token, email) => {
        try {
            const verifyRes = await axios.get(`${API_URL}/verify-token`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (!verifyRes.data.valid) {
                logout();
                return null;
            }

            const profileRes = await axios.get(`${API_URL}/users/${email}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const fullUser = {
                ...profileRes.data,
                token: token,
                role: verifyRes.data.user.role,
            };

            setUser(fullUser);
            return fullUser;

        } catch (err) {
            console.error("Auth error:", err);
            logout();
            return null;
        }
    };

    useEffect(() => {
        const checkAuth = async () => {
            setLoading(true);
            const token = localStorage.getItem('jwtToken') || sessionStorage.getItem('jwtToken');
            const email = localStorage.getItem('email') || sessionStorage.getItem('email');
            const role = localStorage.getItem('role') || sessionStorage.getItem('role');

            if (token && email) {
                // If we already have the role in storage, set a temporary user object
                // This helps with immediate redirects while the full user data is being fetched
                if (role) {
                    setUser({ email, token, role });
                }
                await fetchAndSetUser(token, email);
            }
            setLoading(false);
        };
        checkAuth();
    }, []);


    const login = async (email, password, rememberMe = false) => {
        setLoading(true);
        try {
            const { data } = await axios.post(`${API_URL}/login`, { email, password });

            const storage = rememberMe ? localStorage : sessionStorage;
            storage.setItem('jwtToken', data.token);
            storage.setItem('email', data.email);
            storage.setItem('role', data.role);

            const fullUser = await fetchAndSetUser(data.token, data.email);

            if (fullUser) {
                toast.success("Login successful! Redirecting...");

                // Redirect back to the originally requested page if present
                const returnTo = sessionStorage.getItem('returnTo') || localStorage.getItem('returnTo');
                if (returnTo) {
                    sessionStorage.removeItem('returnTo');
                    localStorage.removeItem('returnTo');
                    router.replace(returnTo);
                } else if (fullUser.role === 'admin') {
                    router.replace('/admin/dashboard');
                } else {
                    router.replace('/dashboard');
                }
            } else {
                throw new Error("Could not fetch user profile after login.");
            }

        } catch (err) {
            const errorMessage = err.response?.data?.error || err.message || 'Login failed. Please check your credentials.';
            toast.error(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        const authKeys = ['jwtToken', 'token', 'email', 'role', 'userId', 'isVerified', 'returnTo', 'redirectAfterLogin'];
        authKeys.forEach((k) => {
            localStorage.removeItem(k);
            sessionStorage.removeItem(k);
        });
        setUser(null);
        router.replace('/auth/login');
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

    const googleLogin = async (credential) => {
        setLoading(true);
        try {
            const { data } = await axios.post(`${API_URL}/google-login`, { credential });

            const storage = localStorage; // Default to local storage for Google SSO
            storage.setItem('jwtToken', data.token);
            storage.setItem('email', data.email);
            storage.setItem('role', data.role);

            // Set additional Google verification items if available immediately
            if (data.userId) storage.setItem("userId", data.userId);
            if (data.isVerified !== undefined) storage.setItem("isVerified", data.isVerified ? "true" : "false");

            const fullUser = await fetchAndSetUser(data.token, data.email);

            if (fullUser) {
                toast.success("Login successful! Redirecting...");

                const returnTo = sessionStorage.getItem('returnTo') || localStorage.getItem('returnTo');
                if (returnTo) {
                    sessionStorage.removeItem('returnTo');
                    localStorage.removeItem('returnTo');
                    router.replace(returnTo);
                } else if (fullUser.role === 'admin') {
                    router.replace('/admin/dashboard');
                } else {
                    router.replace('/dashboard');
                }
            } else {
                throw new Error("Could not fetch user profile after Google login.");
            }

        } catch (err) {
            const errorMessage = err.response?.data?.error || err.message || 'Google Login failed.';
            toast.error(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const value = { user, loading, login, logout, signup, forgotPassword, googleLogin, setUser };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);