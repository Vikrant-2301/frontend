import axios from 'axios';

export const fetchAdminContacts = async () => (await axios.get('/api/contacts')).data;
export const replyToContact = async (id, data) => (await axios.post(`/api/contacts/${id}/reply`, data)).data;
export const deleteAdminContact = async (id) => axios.delete(`/api/contacts/${id}`);

export const fetchAdminSubscribers = async () => (await axios.get('/api/newsletter/list')).data;
export const deleteAdminSubscriber = async (id) => axios.delete(`/api/newsletter/${id}`);
export const sendNewsletter = async ({ ids, subject, message }) => (
  await axios.post('/api/newsletter/send', { ids, subject, message })
).data;

export const closeContact = async (id) => (await axios.post(`/api/contacts/${id}/close`)).data;
export const reopenContact = async (id, by) => (await axios.post(`/api/contacts/${id}/reopen`, { by })).data;

export const fetchAdminNotifications = async () => (await axios.get('/api/notifications')).data;
export const createNotification = async (data) => (await axios.post('/api/notifications', data)).data;
export const deleteNotification = async (id) => axios.delete(`/api/notifications/${id}`);
export const fetchUserNotificationsLocal = async (email) => (await axios.post('/api/notifications/user', { email })).data;

export const fetchPendingBlogs = async () => (await axios.get('/api/pending-blogs')).data;
export const createPendingBlog = async (data) => (await axios.post('/api/pending-blogs', data)).data;
export const deletePendingBlog = async (id) => axios.delete(`/api/pending-blogs/${id}`);
