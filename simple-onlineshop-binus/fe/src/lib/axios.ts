import axios from "axios";
const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api/";

const api = axios.create({
    baseURL: baseURL,
    timeout: 1000,
});

api.interceptors.request.use((config) => {
    console.log("Request made with config:",baseURL)
    return config;
});

api.interceptors.response.use((response) => {
    return response;
});
export default api
