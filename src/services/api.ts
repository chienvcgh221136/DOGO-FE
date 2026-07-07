import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import type {
  Product, Category, Cart, Post, Order, Media, Admin,
  ApiResponse, PaginatedResponse, ContactInfo,
} from '../types';

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

// Request interceptor — gắn sessionId + JWT
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const sessionId = localStorage.getItem('sessionId');
  if (sessionId) config.headers['x-session-id'] = sessionId;

  const token = localStorage.getItem('adminToken');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;

  return config;
});

// Response interceptor — xử lý 401
api.interceptors.response.use(
  (res: AxiosResponse) => res,
  (err) => {
    if (err.response?.status === 401) {
      const path = window.location.pathname;
      if (path.startsWith('/admin') && path !== '/admin/login') {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

// Gửi tín hiệu sang các tab khác khi có thay đổi dữ liệu từ Admin
api.interceptors.response.use((res: AxiosResponse) => {
  const method = res.config.method?.toLowerCase();
  const url = res.config.url || '';
  if (['post', 'put', 'patch', 'delete'].includes(method || '') && url.includes('/admin/')) {
    localStorage.setItem('dogo_last_update', Date.now().toString());
  }
  return res;
});

// ── Public: Products ────────────────────────────

export const productApi = {
  getAll: (params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Product>>('/products', { params }),

  getFeatured: () =>
    api.get<ApiResponse<Product[]>>('/products/featured'),

  getBySlug: (slug: string) =>
    api.get<ApiResponse<Product>>(`/products/${slug}`),
};

// ── Public: Categories ──────────────────────────

export const categoryApi = {
  getTree: () =>
    api.get<ApiResponse<Category[]>>('/categories'),

  getSizes: (code: string) =>
    api.get(`/categories/${code}/sizes`),

  getWoodMaterials: () =>
    api.get('/categories/wood-materials'),
};

// ── Public: Cart ────────────────────────────────

export const cartApi = {
  get: () =>
    api.get<ApiResponse<Cart>>('/cart'),

  add: (data: { productId: string; variantSku: string; quantity: number }) =>
    api.post<ApiResponse<Cart>>('/cart/add', data),

  update: (data: { itemId: string; quantity: number }) =>
    api.put<ApiResponse<Cart>>('/cart/update', data),

  remove: (itemId: string) =>
    api.delete<ApiResponse<Cart>>(`/cart/remove/${itemId}`),

  clear: () =>
    api.delete<ApiResponse<null>>('/cart/clear'),
};

// ── Public: Orders ──────────────────────────────

export const orderApi = {
  create: (data: ContactInfo) =>
    api.post<ApiResponse<Order>>('/orders', data),
};

// ── Public: Posts ───────────────────────────────

export const postApi = {
  getAll: (params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Post>>('/posts', { params }),

  getBySlug: (slug: string) =>
    api.get<ApiResponse<Post>>(`/posts/${slug}`),
};

// ── Public: Consultations ───────────────────────

export const submitConsultation = (data: { name: string; phone: string; productName?: string; message?: string }) =>
  api.post('/consultations', data).then(res => res.data);

export const getConsultations = (params?: Record<string, string | number>) =>
  api.get('/admin/consultations', { params }).then(res => res.data);

export const updateConsultationStatus = (id: string, status: string) =>
  api.put(`/admin/consultations/${id}`, { status }).then(res => res.data);

export const deleteConsultation = (id: string) =>
  api.delete(`/admin/consultations/${id}`).then(res => res.data);

// ── Public: Chat ─────────────────────────────────

export const chatApi = {
  sendMessage: (messages: { role: 'user' | 'assistant', content: string }[]) =>
    api.post<{ reply: string }>('/chat', { messages }),
};

// ── Public: Settings ────────────────────────────

export const settingApi = {
  get: (keys: string[]) =>
    api.get<ApiResponse<Record<string, unknown>>>('/settings', { params: { keys: keys.join(',') } }),

  getOne: (key: string) =>
    api.get(`/settings/${key}`),
};

// ── Admin APIs ───────────────────────────────────

export const adminApi = {
  login: (data: { username: string; password: string }) =>
    api.post<{ success: boolean; data: Admin; token: string }>('/admin/login', data),

  me: () =>
    api.get<ApiResponse<Admin>>('/admin/me'),

  products: {
    getAll: (params?: Record<string, string | number>) =>
      api.get<PaginatedResponse<Product>>('/admin/products', { params }),

    getById: (id: string) =>
      api.get<ApiResponse<Product>>(`/admin/products/${id}`),

    create: (data: Partial<Product>) =>
      api.post<ApiResponse<Product>>('/admin/products', data),

    update: (id: string, data: Partial<Product>) =>
      api.put<ApiResponse<Product>>(`/admin/products/${id}`, data),

    delete: (id: string) =>
      api.delete<ApiResponse<null>>(`/admin/products/${id}`),
  },

  media: {
    getAll: (params?: Record<string, string | number>) =>
      api.get<PaginatedResponse<Media>>('/admin/media', { params }),

    upload: (formData: FormData, folder: 'product' | 'post' | 'general' = 'product') =>
      api.post<ApiResponse<Media>>(`/admin/media/upload/${folder}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),

    delete: (id: string) =>
      api.delete<ApiResponse<null>>(`/admin/media/${id}`),
  },

  orders: {
    getAll: (params?: Record<string, string>) =>
      api.get<PaginatedResponse<Order>>('/admin/orders', { params }),

    update: (id: string, data: { status?: string; adminNote?: string }) =>
      api.put<ApiResponse<Order>>(`/admin/orders/${id}`, data),

    delete: (id: string) =>
      api.delete<ApiResponse<null>>(`/admin/orders/${id}`),
  },

  posts: {
    getAll: (params?: Record<string, string>) =>
      api.get<PaginatedResponse<Post>>('/admin/posts', { params }),

    create: (data: Partial<Post>) =>
      api.post<ApiResponse<Post>>('/admin/posts', data),

    update: (id: string, data: Partial<Post>) =>
      api.put<ApiResponse<Post>>(`/admin/posts/${id}`, data),

    delete: (id: string) =>
      api.delete<ApiResponse<null>>(`/admin/posts/${id}`),
  },

  settings: {
    update: (key: string, data: { value: unknown; label?: string }) =>
      api.put(`/admin/settings/${key}`, data),
  },
};

export default api;
