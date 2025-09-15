import axios from 'axios';

// FIX: This logic now correctly switches between local and production backend URLs.
const isDevelopment = process.env.NODE_ENV === 'development';
const API_BASE_URL = isDevelopment 
    ? 'http://localhost:8000/api/v1' 
    : process.env.NEXT_PUBLIC_API_BASE_URL; // Your production URL goes in .env.production.local

const getAuthHeaders = () => {
    const token = localStorage.getItem('jwtToken') || sessionStorage.getItem('jwtToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const api = axios.create({
    baseURL: API_BASE_URL,
});

api.interceptors.request.use(config => {
    config.headers = {
        ...config.headers,
        ...getAuthHeaders(),
    };
    return config;
});

// --- User Management ---
export const fetchUsers = async () => (await api.get('/auth/users')).data;
export const deleteUser = async (id) => api.delete(`/auth/users/${id}`);

// FIX: Ensures profile data is sent correctly as JSON.
export const updateUser = async (formData) => (await api.put('/auth/profile', formData, {
    headers: { 'Content-Type': 'application/json' },
})).data;

export const updatePassword = async (passwordData) => (await api.post('/auth/password', passwordData)).data;

// --- Other API functions ---
export const fetchCourses = async () => (await api.get('/courses/all')).data;
export const addCourse = async (courseData) => (await api.post('/courses/upload', courseData)).data;
export const updateCourse = async (courseId, courseData) => api.put(`/courses/update/${courseId}`, courseData);
export const deleteCourse = async (courseId) => api.delete(`/courses/delete/${courseId}`);
export const fetchPosts = async () => {
    try {
        const response = await api.get('/posts/all');
        return response.data.posts || [];
    } catch (error) {
        if (error.response && error.response.status === 404) return [];
        throw error;
    }
};
export const deletePost = async (postId) => api.delete(`/posts/${postId}`);
export const fetchCertifications = async () => (await api.get('/certifications/all')).data;
export const addCertification = async (formData) => {
    return await api.post('/certifications/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};
export const deleteCertification = async (id) => api.delete(`/certifications/delete/${id}`);
export const fetchRegistrations = async () => (await api.get('/register/all')).data;