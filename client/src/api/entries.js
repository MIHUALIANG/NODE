import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
});

api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const entriesApi = {
  getAll() {
    return api.get('/entries');
  },

  getById(id) {
    return api.get(`/entries/${id}`);
  },

  create(data) {
    return api.post('/entries', data);
  },

  delete(id) {
    return api.delete(`/entries/${id}`);
  }
};

export const uploadApi = {
  uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  }
};

export const getImageUrl = (imagePath) => {
  return `/api/images/${imagePath}`;
};

export default api;
