import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Basic ' + btoa('admin:admin'),
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    config.headers.Authorization = 'Basic ' + btoa('admin:admin');
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    // Handle error responses
    if (error.response) {
      // Server responded with an error status
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request was made but no response
      console.error('Network Error:', error.request);
    } else {
      // Error in request setup
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout')
};

export const donorAPI = {
  getAll: () => api.get('/donors'),
  getById: (id) => api.get(`/donors/${id}`),
  search: (condition) => api.post('/donors/search', condition),
  create: (donor) => api.post('/donors', donor),
  update: (donor) => api.put('/donors', donor),
  delete: (id) => api.delete(`/donors/${id}`)
};

export const giftAPI = {
  getAll: () => api.get('/gifts'),
  getById: (id) => api.get(`/gifts/${id}`),
  search: (condition) => api.post('/gifts/search', condition),
  create: (gift) => api.post('/gifts', gift),
  update: (gift) => api.put('/gifts', gift),
  delete: (id) => api.delete(`/gifts/${id}`)
};

export const inventoryAPI = {
  getAll: () => api.get('/inventory'),
  getById: (id) => api.get(`/inventory/${id}`),
  search: (condition) => api.post('/inventory/search', condition),
  create: (inventory) => api.post('/inventory', inventory),
  update: (inventory) => api.put('/inventory', inventory),
  delete: (id) => api.delete(`/inventory/${id}`)
};

export const feedbackAPI = {
  getAll: () => api.get('/feedback'),
  getById: (id) => api.get(`/feedback/${id}`),
  search: (condition) => api.post('/feedback/search', condition),
  create: (feedback) => api.post('/feedback', feedback),
  update: (feedback) => api.put('/feedback', feedback),
  delete: (id) => api.delete(`/feedback/${id}`)
};

export const supplierAPI = {
  getAll: () => api.get('/suppliers'),
  getById: (id) => api.get(`/suppliers/${id}`),
  search: (condition) => api.post('/suppliers/search', condition),
  create: (supplier) => api.post('/suppliers', supplier),
  update: (supplier) => api.put('/suppliers', supplier),
  delete: (id) => api.delete(`/suppliers/${id}`)
};

export const receivableAPI = {
  getAll: () => api.get('/receivables'),
  getById: (id) => api.get(`/receivables/${id}`),
  search: (condition) => api.post('/receivables/search', condition),
  create: (receivable) => api.post('/receivables', receivable),
  update: (receivable) => api.put('/receivables', receivable),
  delete: (id) => api.delete(`/receivables/${id}`)
};

export const taxReceiptAPI = {
  getAll: () => api.get('/tax-receipts'),
  getById: (id) => api.get(`/tax-receipts/${id}`),
  search: (condition) => api.post('/tax-receipts/search', condition),
  create: (taxReceipt) => api.post('/tax-receipts', taxReceipt),
  update: (taxReceipt) => api.put('/tax-receipts', taxReceipt),
  delete: (id) => api.delete(`/tax-receipts/${id}`)
};

export const eventAPI = {
  getAll: () => api.get('/events'),
  getById: (id) => api.get(`/events/${id}`),
  search: (condition) => api.post('/events/search', condition),
  create: (event) => api.post('/events', event),
  update: (event) => api.put('/events', event),
  delete: (id) => api.delete(`/events/${id}`)
};

export const eventStaffAPI = {
  getAll: () => api.get('/event-staff'),
  getById: (ids) => api.get(`/event-staff/${ids.eventId}/${ids.staffId}`),
  search: (condition) => api.post('/event-staff/search', condition),
  create: (eventStaff) => api.post('/event-staff', eventStaff),
  update: (eventStaff) => api.put('/event-staff', eventStaff),
  delete: (ids) => api.delete(`/event-staff/${ids.eventId}/${ids.staffId}`)
};

export const staffAPI = {
  getAll: () => api.get('/staff'),
  getById: (id) => api.get(`/staff/${id}`),
  search: (condition) => api.post('/staff/search', condition),
  create: (staff) => api.post('/staff', staff),
  update: (staff) => api.put('/staff', staff),
  delete: (id) => api.delete(`/staff/${id}`)
};

export const staffSupplierWorkAPI = {
  getAll: () => api.get('/staff-supplier-work'),
  getById: (ids) => api.get(`/staff-supplier-work/${ids.staffId}/${ids.supplierId}`),
  search: (condition) => api.post('/staff-supplier-work/search', condition),
  create: (staffSupplierWork) => api.post('/staff-supplier-work', staffSupplierWork),
  delete: (ids) => api.delete(`/staff-supplier-work/${ids.staffId}/${ids.supplierId}`),
  deleteByStaffId: (staffId) => api.delete(`/staff-supplier-work/staff/${staffId}`)
};

export const payableAPI = {
  getAll: () => api.get('/payables'),
  getById: (id) => api.get(`/payables/${id}`),
  search: (condition) => api.post('/payables/search', condition),
  create: (payable) => api.post('/payables', payable),
  update: (payable) => api.put('/payables', payable),
  delete: (id) => api.delete(`/payables/${id}`)
};

export const reportAPI = {
  generate: (params) => api.post('/reports/generate', params),
  export: (format, params) => api.post(`/reports/export/${format}`, params)
};

export default api;
