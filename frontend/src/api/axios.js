import axios from 'axios';
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.request.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try{
        await api.post('/auth/renew');
        return api(originalRequest);
      }catch (e){
        return Promise.reject(e);
      }
    }
    return Promise.reject(error);
  }
);
export default api;