import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  },
);

export const getImageUrl = (imagePath) => {
  return `/api/images/${imagePath}`;
};

export const getCurrentUser = () => {
  const userStr = sessionStorage.getItem("user");
  if (userStr) {
    return JSON.parse(userStr);
  }
  return null;
};

export const entriesApi = {
  getAll() {
    const user = getCurrentUser();
    if (!user) {
      return Promise.reject(new Error("User not logged in"));
    }
    return api.get("/entries", { params: { userId: user.id } });
  },

  getById(id) {
    const user = getCurrentUser();
    if (!user) {
      return Promise.reject(new Error("User not logged in"));
    }
    return api.get(`/entries/${id}`, { params: { userId: user.id } });
  },

  create(data) {
    const user = getCurrentUser();
    if (!user) {
      return Promise.reject(new Error("User not logged in"));
    }
    return api.post("/entries", { ...data, userId: user.id });
  },

  update(id, data) {
    const user = getCurrentUser();
    if (!user) {
      return Promise.reject(new Error("User not logged in"));
    }
    return api.put(`/entries/${id}`, { ...data, userId: user.id });
  },

  delete(id) {
    const user = getCurrentUser();
    if (!user) {
      return Promise.reject(new Error("User not logged in"));
    }
    return api.delete(`/entries/${id}`, { params: { userId: user.id } });
  },
};

export const uploadApi = {
  uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file);
    return api.post("/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};

export const usersApi = {
  register(username, password, email) {
    return api.post("/users/register", { username, password, email });
  },

  login(username, password) {
    return api.post("/users/login", { username, password });
  },
};

export default api;
