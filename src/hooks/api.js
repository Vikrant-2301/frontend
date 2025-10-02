import axios from 'axios';

const isDevelopment = process.env.NODE_ENV === 'development';
const API_BASE_URL = isDevelopment 
    ? 'http://localhost:8000/api/v1' 
    : 'https://backend-09d7.onrender.com/api/v1';

const getAuthHeaders = () => {
    const token = localStorage.getItem('jwtToken') || sessionStorage.getItem('jwtToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const api = axios.create({
    baseURL: API_BASE_URL,
});

api.interceptors.request.use(config => {
    config.headers = { ...config.headers, ...getAuthHeaders() };
    return config;
});

export const fetchSheetRegistrations = async () => {
    try {
        const { data } = await axios.get('/api/registrations');
        return data;
    } catch (error) {
        throw new Error(error.response?.data?.error || "Could not connect to the registration sheet.");
    }
}

// --- NEW: Function to get notifications from the separate Google Sheet ---
export const fetchSheetNotifications = async () => {
    try {
        const { data } = await axios.get('/api/notification');
        return data;
    } catch (error) {
        throw new Error(error.response?.data?.error || "Could not connect to the notifications sheet.");
    }
};


// --- User Management ---
export const fetchUsers = async () => (await api.get('/auth/users')).data;
export const fetchUserByEmail = async (email) => (await api.get(`/auth/users/${email}`)).data;
export const deleteUser = async (id) => api.delete(`/auth/users/${id}`);
export const updateUser = async (formData) => (await api.put('/auth/profile', formData)).data;
export const updatePassword = async (passwordData) => (await api.post('/auth/password', passwordData)).data;

// --- User-Specific Data ---
export const fetchUserCompetitions = async () => (await api.get('/competitions/user/my-competitions')).data; 
export const fetchUserNotifications = async () => (await api.get('/notifications')).data;

// --- Admin Competition Management ---
export const fetchAllCompetitions = async () => (await api.get('/competitions/all')).data;
export const addCompetition = async (compData) => (await api.post('/competitions', compData)).data;
export const updateCompetition = async (id, compData) => (await api.put(`/competitions/${id}`, compData)).data;
export const deleteCompetition = async (id) => api.delete(`/competitions/${id}`);

// --- Other API functions ---
export const fetchRegistrations = async () => (await api.get('/register/all')).data;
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
    return await api.post('/certifications/upload', formData);
};
export const deleteCertification = async (id) => api.delete(`/certifications/delete/${id}`);