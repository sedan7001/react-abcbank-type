import axios from 'axios';

export interface Organization {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface AxiosInstance {
  get<T>(url: string, config?: unknown): Promise<{ data: T }>;
  post<T>(url: string, data?: unknown, config?: unknown): Promise<{ data: T }>;
  put<T>(url: string, data?: unknown, config?: unknown): Promise<{ data: T }>;
  delete<T>(url: string, config?: unknown): Promise<{ data: T }>;
}

export interface ClientConstructorParams {
  axiosInstance: AxiosInstance;
}

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: '',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});
