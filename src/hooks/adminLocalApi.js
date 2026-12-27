import axios from 'axios';

const localApi = axios.create();

localApi.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token =
      localStorage.getItem('jwtToken') ||
      sessionStorage.getItem('jwtToken') ||
      localStorage.getItem('token') ||
      sessionStorage.getItem('token');
    if (token && token !== 'undefined' && token !== 'null') {
      config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
    }
  }
  return config;
});

export const fetchAdminContacts = async () => (await localApi.get('/api/contacts')).data;
export const replyToContact = async (id, data) => (await localApi.post(`/api/contacts/${id}/reply`, data)).data;
export const deleteAdminContact = async (id) => localApi.delete(`/api/contacts/${id}`);

export const fetchAdminSubscribers = async () => (await localApi.get('/api/newsletter/list')).data;
export const deleteAdminSubscriber = async (id) => localApi.delete(`/api/newsletter/${id}`);
export const sendNewsletter = async ({ ids, subject, message }) => (
  await localApi.post('/api/newsletter/send', { ids, subject, message })
).data;

export const closeContact = async (id) => (await localApi.post(`/api/contacts/${id}/close`)).data;
export const reopenContact = async (id, by) => (await localApi.post(`/api/contacts/${id}/reopen`, { by })).data;

export const fetchAdminNotifications = async () => (await localApi.get('/api/notifications')).data;
export const createNotification = async (data) => (await localApi.post('/api/notifications', data)).data;
export const deleteNotification = async (id) => localApi.delete(`/api/notifications/${id}`);
export const fetchUserNotificationsLocal = async (email) => (await localApi.post('/api/notifications/user', { email })).data;

export const fetchPendingBlogs = async () => (await localApi.get('/api/pending-blogs')).data;
export const createPendingBlog = async (data) => (await localApi.post('/api/pending-blogs', data)).data;
export const deletePendingBlog = async (id) => localApi.delete(`/api/pending-blogs/${id}`);

export const fetchAdminMentors = async () => (await localApi.get('/api/admin/mentors')).data;
export const fetchAdminLegacyUsers = async () => (await localApi.get('/api/admin/legacy-users')).data;
export const fetchCompetitionPolls = async () => (await localApi.get('/api/competition-poll')).data;
export const deleteCompetitionPoll = async (id) => localApi.delete(`/api/competition-poll?id=${encodeURIComponent(id)}`);
