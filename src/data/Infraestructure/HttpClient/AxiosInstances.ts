import axios, { type AxiosInstance } from 'axios';
const AUTH_BASE_URL = import.meta.env.VITE_BASE_URL;
export const AUTH_AXIOS_INSTANCE: AxiosInstance = axios.create({
    baseURL: `${AUTH_BASE_URL}api/`
  });