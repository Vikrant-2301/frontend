// src/hooks/api.js
import axios from 'axios';

const isDevelopment = process.env.NODE_ENV === 'development';
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  (isDevelopment
    ? 'http://localhost:8000/api/v1'
    : 'https://backend-09d7.onrender.com/api/v1');

const getAuthHeaders = () => {
  if (typeof window === 'undefined') return {};
  try {
    let token =
      localStorage.getItem('jwtToken') ||
      sessionStorage.getItem('jwtToken') ||
      localStorage.getItem('token') ||
      sessionStorage.getItem('token');

    // Validate token is not "undefined" or "null" string
    if (token && (token === 'undefined' || token === 'null')) {
      localStorage.removeItem('jwtToken');
      sessionStorage.removeItem('jwtToken');
      token = null;
    }

    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch (e) {
    return {};
  }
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
        const { data } = await axios.get('/api/registrations', { headers: getAuthHeaders() });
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
export const updateCertification = async (id, formData) => {
    return await api.put(`/certifications/update/${id}`, formData);
};
export const deleteCertification = async (id) => api.delete(`/certifications/delete/${id}`);

// --- Blog Management (Admin) ---
export const fetchAdminBlogs = async () => (await api.get('/blogs/admin/all')).data;
export const createBlog = async (blogData) => (await api.post('/blogs', blogData)).data;
export const updateBlog = async (id, blogData) => (await api.put(`/blogs/${id}`, blogData)).data;
export const deleteBlog = async (id) => api.delete(`/blogs/${id}`);

// --- NEW BLOG ENGAGEMENT FUNCTIONS ---
export const likeBlogPost = async (postId) => (await api.post(`/blogs/${postId}/like`)).data;
export const incrementBlogShares = async (postId) => (await api.post(`/blogs/${postId}/share`)).data;
// Note: unlike is the same endpoint as like, the backend logic handles the toggle.
export const unlikeBlogPost = async (postId) => (await api.post(`/blogs/${postId}/like`)).data;

// --- AUTHOR MANAGEMENT (NEW) ---
export const fetchAuthors = async () => (await api.get('/authors')).data;
export const fetchAuthorById = async (id) => (await api.get(`/authors/${id}`)).data;
export const addAuthor = async (authorData) => (await api.post('/authors', authorData)).data;
export const updateAuthor = async (id, authorData) => (await api.put(`/authors/${id}`, authorData)).data;
export const deleteAuthor = async (id) => api.delete(`/authors/${id}`);
// --- END NEW FUNCTIONS ---

export const uploadBlogImage = async (formData) => {
    // formData is expected to be a FormData object
    // We need to set the Content-Type to 'multipart/form-data'
    // The 'api' interceptor already adds the auth token.
    const { data } = await api.post('/upload/image', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return data; // returns { message, url, fileId }
};

export const uploadVotingImage = async (formData) => {
    const { data } = await api.post('/upload/voting-image', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return data;
};

export const toggleFavoriteBlog = async (blogId) => {
    return (await api.post(`/auth/profile/favorites/blog/${blogId}`)).data;
};

export const fetchUserFavorites = async () => {
    const response = await api.get('/auth/profile/favorites');
    return response.data;
};

export const fetchAdminContacts = async () => (await api.get('/contacts')).data;
export const replyToContact = async (id, data) => (await api.post(`/contacts/${id}/reply`, data)).data;
export const deleteAdminContact = async (id) => api.delete(`/contacts/${id}`);

export const fetchAdminSubscribers = async () => (await api.get('/newsletter')).data;
export const deleteAdminSubscriber = async (id) => api.delete(`/newsletter/${id}`);

// --- VOTING SYSTEM ---
export const fetchVotingProjects = async () => (await api.get('/voting')).data;
export const castVote = async (projectId, turnstileToken) => (await api.post('/voting/vote', { projectId, turnstileToken })).data;
export const createVotingProject = async (projectData) => (await api.post('/voting', projectData)).data;
export const updateVotingProject = async (id, projectData) => (await api.put(`/voting/${id}`, projectData)).data;
export const addManualVotes = async (id, count) => (await api.post(`/voting/admin/vote/${id}`, { count })).data;
export const deleteVotingProject = async (id) => api.delete(`/voting/${id}`);
export const fetchAllVotes = async () => (await api.get('/voting/admin/votes')).data;
export const fetchVotingStats = async () => (await api.get('/voting/admin/stats')).data;

export const fetchSystemSettings = async () => {
  try {
    const { data } = await axios.get('/api/system-settings');
    return data;
  } catch {
    return (await api.get('/settings')).data;
  }
};

export const updateSystemSettings = async (settings) => {
  const { data } = await axios.put('/api/system-settings', settings, {
    headers: getAuthHeaders(),
  });
  // Keep legacy Express settings in sync if registrationOpen or votingOpen changed
  if (settings.registrationOpen !== undefined || settings.votingOpen !== undefined) {
    api.put('/settings', settings).catch(() => {});
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('da:settings-updated', { detail: data }));
  }
  return data;
};

// --- WALLPAPERS SYSTEM ---
export const fetchWallpapers = async (params = {}) => {
  const query = new URLSearchParams();
  if (params.page) query.append('page', params.page);
  if (params.limit) query.append('limit', params.limit);
  if (params.category) query.append('category', params.category);
  if (params.aspectRatio) query.append('aspectRatio', params.aspectRatio);
  if (params.search) query.append('search', params.search);
  if (params.sort) query.append('sort', params.sort);
  if (params.featured) query.append('featured', params.featured);

  const queryString = query.toString() ? `?${query.toString()}` : '';
  return (await api.get(`/wallpapers${queryString}`)).data;
};

export const fetchWallpaperById = async (id) => (await api.get(`/wallpapers/detail/${id}`)).data;
export const downloadWallpaperApi = async (id) => (await api.post(`/wallpapers/${id}/download`)).data;
export const toggleLikeWallpaperApi = async (id) => (await api.post(`/wallpapers/${id}/like`)).data;

export const downloadWallpaperFileApi = async (id, fileName, directImageUrl = null) => {
  const triggerBrowserDownload = (url, name) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = name || 'discoverarch-wallpaper.jpg';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 400);
  };

  const downloadFromDirectUrl = async (imgUrl, name) => {
    if (!imgUrl) return false;

    // Attempt 1: Fetch as blob (preserves accurate filename and no navigation)
    try {
      const response = await fetch(imgUrl, { mode: 'cors' });
      if (response.ok) {
        const blob = await response.blob();
        if (blob && blob.size > 0) {
          const blobUrl = window.URL.createObjectURL(blob);
          triggerBrowserDownload(blobUrl, name);
          setTimeout(() => window.URL.revokeObjectURL(blobUrl), 20000);
          return true;
        }
      }
    } catch (e) {
      console.warn('Direct blob fetch failed, trying offscreen canvas fallback:', e);
    }

    // Attempt 2: Offscreen Canvas conversion for images with CORS headers
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imgUrl;
      });
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.98));
      if (blob) {
        const blobUrl = window.URL.createObjectURL(blob);
        triggerBrowserDownload(blobUrl, name);
        setTimeout(() => window.URL.revokeObjectURL(blobUrl), 20000);
        return true;
      }
    } catch (e) {
      console.warn('Canvas conversion failed, falling back to direct anchor:', e);
    }

    // Attempt 3: Direct browser download anchor
    triggerBrowserDownload(imgUrl, name);
    return true;
  };

  // Step 1: Increment download count in DB (non-blocking)
  if (id) {
    downloadWallpaperApi(id).catch((err) => {
      console.warn('Download tracking non-blocking notice:', err);
    });
  }

  // Step 2: Try high-speed stream from backend proxy
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('jwtToken') ||
        sessionStorage.getItem('jwtToken') ||
        localStorage.getItem('token') ||
        sessionStorage.getItem('token')
      : '';

  let streamSuccess = false;

  try {
    const response = await api.get(`/wallpapers/${id}/download-file`, {
      responseType: 'blob',
      params: token ? { token } : {},
      timeout: 15000,
    });

    if (response.data && response.data.size > 0 && !response.data.type?.includes('application/json')) {
      const blob = new Blob([response.data], {
        type: response.headers['content-type'] || 'image/jpeg',
      });
      const blobUrl = window.URL.createObjectURL(blob);
      triggerBrowserDownload(blobUrl, fileName);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 20000);
      streamSuccess = true;
      return true;
    } else if (response.data && response.data.type?.includes('application/json')) {
      // Backend returned JSON error packaged in blob
      const text = await response.data.text();
      try {
        const parsed = JSON.parse(text);
        if (parsed?.error) {
          throw new Error(parsed.error);
        }
      } catch (e) {
        if (e.message && !e.message.includes('JSON')) throw e;
      }
    }
  } catch (streamError) {
    console.warn('Backend stream proxy unavailable, triggering client fallback...', streamError);

    // If server specifically returned 401 unauthorized, parse and throw
    if (streamError.response?.status === 401) {
      let message = 'You must be logged in to download wallpapers.';
      if (streamError.response?.data instanceof Blob) {
        try {
          const text = await streamError.response.data.text();
          const json = JSON.parse(text);
          if (json.error) message = json.error;
        } catch (e) {}
      }
      throw new Error(message);
    }
  }

  // Step 3: Fallback to directImageUrl if stream proxy failed
  if (!streamSuccess) {
    if (directImageUrl) {
      await downloadFromDirectUrl(directImageUrl, fileName);
      return true;
    }

    // Attempt to look up imageUrl from wallpaper detail endpoint
    if (id) {
      try {
        const detail = await fetchWallpaperById(id);
        const fallbackUrl = detail?.wallpaper?.imageUrl || detail?.imageUrl;
        if (fallbackUrl) {
          await downloadFromDirectUrl(fallbackUrl, fileName);
          return true;
        }
      } catch (e) {
        console.warn('Could not fetch wallpaper details for fallback:', e);
      }
    }

    throw new Error('Failed to download wallpaper. Please try again.');
  }

  return true;
};

// Admin Wallpaper Management
export const fetchWallpaperStats = async () => (await api.get('/wallpapers/admin/stats')).data;
export const createWallpaperApi = async (formData) => {
  return (await api.post('/wallpapers', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })).data;
};
export const updateWallpaperApi = async (id, data) => (await api.put(`/wallpapers/${id}`, data)).data;
export const deleteWallpaperApi = async (id) => (await api.delete(`/wallpapers/${id}`)).data;

// --- MONGODB REGISTRATIONS (NEW) ---
export const fetchMyRegistrations = async (email) =>
  (await axios.get(`/api/competitions/my-registrations?email=${encodeURIComponent(email || '')}`, { headers: getAuthHeaders() })).data;
export const fetchAdminRegistrationsDB = async () =>
  (await axios.get('/api/admin/registrations/database', { headers: getAuthHeaders() })).data;

// --- SYSTEM HEALTH ---
export const fetchBackendHealth = async () => (await api.get('/health', { timeout: 6000 })).data;

export default api;

