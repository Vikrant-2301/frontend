import axios from 'axios';

// This logic correctly switches between local and production backend URLs.
const isDevelopment = process.env.NODE_ENV === 'development';
const API_BASE_URL = isDevelopment 
    ? 'http://localhost:8000/api/v1' 
    : 'https://backend-09d7.onrender.com/api/v1'; // Keep your production URL for when you deploy

const getAuthHeaders = () => {
    const token = localStorage.getItem('jwtToken') || sessionStorage.getItem('jwtToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const api = axios.create({
    baseURL: API_BASE_URL,
});

// This interceptor automatically adds the auth token to every request.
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

// FIX: Removed the explicit 'headers' object. The interceptor will now correctly
// add the Authorization token, and axios will handle the Content-Type.
export const updateUser = async (formData) => (await api.put('/auth/profile', formData)).data;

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

// FIX: Also removed the headers from this function, as it had the same issue.
// Axios will automatically set the correct multipart/form-data header.
export const addCertification = async (formData) => {
    return await api.post('/certifications/upload', formData);
};

export const deleteCertification = async (id) => api.delete(`/certifications/delete/${id}`);
export const fetchRegistrations = async () => (await api.get('/register/all')).data;