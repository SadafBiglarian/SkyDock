import axios from "axios";
import { AUTH_ADMIN_TOKEN_KEY, AUTH_USER_TOKEN_KEY, getItem } from "./local-storage";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const publiclAxios = axios.create({
  baseURL: API_URL,
});

export const userAxios = axios.create({
  baseURL: API_URL,
});

userAxios.interceptors.request.use(
  (config) => {
    const token = getItem(AUTH_USER_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const adminAxios = axios.create({
  baseURL: API_URL,
});

adminAxios.interceptors.request.use(
  (config) => {
    const token = getItem(AUTH_ADMIN_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
