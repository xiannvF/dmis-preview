import axios from 'axios';
import donorsSeed from '../data/donors.json';
import giftsSeed from '../data/gifts.json';
import inventorySeed from '../data/inventory.json';
import feedbackSeed from '../data/feedback.json';
import suppliersSeed from '../data/suppliers.json';
import receivablesSeed from '../data/receivables.json';
import taxReceiptsSeed from '../data/tax-receipts.json';
import eventsSeed from '../data/events.json';
import eventStaffSeed from '../data/event-staff.json';
import staffSeed from '../data/staff.json';
import staffSupplierWorkSeed from '../data/staff-supplier-work.json';
import payablesSeed from '../data/payables.json';

const useDemoApi =
  import.meta.env.VITE_USE_DEMO_API === 'true' ||
  (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io'));

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Basic ' + btoa('admin:admin'),
  }
});

api.interceptors.request.use(
  (config) => {
    config.headers.Authorization = 'Basic ' + btoa('admin:admin');
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);

const demoConfig = {
  donors: { storageKey: 'demo-donors', seed: donorsSeed, idField: 'donorId' },
  gifts: { storageKey: 'demo-gifts', seed: giftsSeed, idField: 'giftId' },
  inventory: { storageKey: 'demo-inventory', seed: inventorySeed, idField: 'inventoryId' },
  feedback: { storageKey: 'demo-feedback', seed: feedbackSeed, idField: 'feedbackId' },
  suppliers: { storageKey: 'demo-suppliers', seed: suppliersSeed, idField: 'supplierId' },
  receivables: { storageKey: 'demo-receivables', seed: receivablesSeed, idField: 'receivableId' },
  'tax-receipts': { storageKey: 'demo-tax-receipts', seed: taxReceiptsSeed, idField: 'receiptId' },
  events: { storageKey: 'demo-events', seed: eventsSeed, idField: 'eventId' },
  'event-staff': { storageKey: 'demo-event-staff', seed: eventStaffSeed, idField: ['eventId', 'staffId'] },
  staff: { storageKey: 'demo-staff', seed: staffSeed, idField: 'staffId' },
  'staff-supplier-work': { storageKey: 'demo-staff-supplier-work', seed: staffSupplierWorkSeed, idField: ['staffId', 'supplierId'] },
  payables: { storageKey: 'demo-payables', seed: payablesSeed, idField: 'payableId' }
};

const clone = (value) => JSON.parse(JSON.stringify(value));

const readCollection = (key) => {
  const config = demoConfig[key];
  if (!config) {
    return [];
  }

  const saved = localStorage.getItem(config.storageKey);
  if (!saved) {
    const initial = clone(config.seed);
    localStorage.setItem(config.storageKey, JSON.stringify(initial));
    return initial;
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    const fallback = clone(config.seed);
    localStorage.setItem(config.storageKey, JSON.stringify(fallback));
    return fallback;
  }
};

const writeCollection = (key, items) => {
  const config = demoConfig[key];
  localStorage.setItem(config.storageKey, JSON.stringify(items));
  return clone(items);
};

const matchesCondition = (item, condition = {}) =>
  Object.entries(condition).every(([field, expected]) => {
    if (expected === '' || expected === null || typeof expected === 'undefined') {
      return true;
    }
    const actual = item?.[field];
    return String(actual ?? '').toLowerCase().includes(String(expected).toLowerCase());
  });

const nextId = (items, idField) =>
  items.reduce((max, item) => Math.max(max, Number(item?.[idField] || 0)), 0) + 1;

const createDemoEntityApi = (key) => {
  const config = demoConfig[key];

  const findIndex = (items, value) => {
    if (Array.isArray(config.idField)) {
      return items.findIndex((item) =>
        config.idField.every((field) => String(item[field]) === String(value[field]))
      );
    }
    return items.findIndex((item) => String(item[config.idField]) === String(value));
  };

  const getIdObject = (payload) => {
    if (Array.isArray(config.idField)) {
      return config.idField.reduce((acc, field) => {
        acc[field] = payload[field];
        return acc;
      }, {});
    }
    return payload[config.idField];
  };

  return {
    getAll: async () => clone(readCollection(key)),
    getById: async (id) => {
      const items = readCollection(key);
      const index = findIndex(items, id);
      return index >= 0 ? clone(items[index]) : null;
    },
    search: async (condition) => clone(readCollection(key).filter((item) => matchesCondition(item, condition))),
    create: async (payload) => {
      const items = readCollection(key);
      const nextPayload = clone(payload);

      if (!Array.isArray(config.idField) && !nextPayload[config.idField]) {
        nextPayload[config.idField] = nextId(items, config.idField);
      }

      items.push(nextPayload);
      writeCollection(key, items);
      return clone(nextPayload);
    },
    update: async (payload) => {
      const items = readCollection(key);
      const index = findIndex(items, getIdObject(payload));
      if (index < 0) {
        throw new Error(`Cannot update missing ${key} record.`);
      }
      items[index] = { ...items[index], ...clone(payload) };
      writeCollection(key, items);
      return clone(items[index]);
    },
    delete: async (id) => {
      const items = readCollection(key);
      const index = findIndex(items, id);
      if (index >= 0) {
        items.splice(index, 1);
        writeCollection(key, items);
      }
      return true;
    }
  };
};

const donorDemoApi = createDemoEntityApi('donors');
const giftDemoApi = createDemoEntityApi('gifts');
const inventoryDemoApi = createDemoEntityApi('inventory');
const feedbackDemoApi = createDemoEntityApi('feedback');
const supplierDemoApi = createDemoEntityApi('suppliers');
const receivableDemoApi = createDemoEntityApi('receivables');
const taxReceiptDemoApi = createDemoEntityApi('tax-receipts');
const eventDemoApi = createDemoEntityApi('events');
const eventStaffDemoApi = createDemoEntityApi('event-staff');
const staffDemoApi = createDemoEntityApi('staff');
const staffSupplierWorkDemoApi = createDemoEntityApi('staff-supplier-work');
const payableDemoApi = createDemoEntityApi('payables');

staffSupplierWorkDemoApi.deleteByStaffId = async (staffId) => {
  const items = readCollection('staff-supplier-work').filter((item) => String(item.staffId) !== String(staffId));
  writeCollection('staff-supplier-work', items);
  return true;
};

const createEntityApi = (path) => ({
  getAll: () => api.get(`/${path}`),
  getById: (id) => api.get(`/${path}/${id}`),
  search: (condition) => api.post(`/${path}/search`, condition),
  create: (payload) => api.post(`/${path}`, payload),
  update: (payload) => api.put(`/${path}`, payload),
  delete: (id) => api.delete(`/${path}/${id}`)
});

const createCompositeEntityApi = (path, idToPath) => ({
  getAll: () => api.get(`/${path}`),
  getById: (ids) => api.get(`/${path}/${idToPath(ids)}`),
  search: (condition) => api.post(`/${path}/search`, condition),
  create: (payload) => api.post(`/${path}`, payload),
  update: (payload) => api.put(`/${path}`, payload),
  delete: (ids) => api.delete(`/${path}/${idToPath(ids)}`)
});

export const authAPI = useDemoApi
  ? {
      login: async (credentials) => credentials,
      register: async (userData) => userData,
      logout: async () => true
    }
  : {
      login: (credentials) => api.post('/auth/login', credentials),
      register: (userData) => api.post('/auth/register', userData),
      logout: () => api.post('/auth/logout')
    };

export const donorAPI = useDemoApi ? donorDemoApi : createEntityApi('donors');
export const giftAPI = useDemoApi ? giftDemoApi : createEntityApi('gifts');
export const inventoryAPI = useDemoApi ? inventoryDemoApi : createEntityApi('inventory');
export const feedbackAPI = useDemoApi ? feedbackDemoApi : createEntityApi('feedback');
export const supplierAPI = useDemoApi ? supplierDemoApi : createEntityApi('suppliers');
export const receivableAPI = useDemoApi ? receivableDemoApi : createEntityApi('receivables');
export const taxReceiptAPI = useDemoApi ? taxReceiptDemoApi : createEntityApi('tax-receipts');
export const eventAPI = useDemoApi ? eventDemoApi : createEntityApi('events');
export const eventStaffAPI = useDemoApi
  ? eventStaffDemoApi
  : createCompositeEntityApi('event-staff', (ids) => `${ids.eventId}/${ids.staffId}`);
export const staffAPI = useDemoApi ? staffDemoApi : createEntityApi('staff');
export const staffSupplierWorkAPI = useDemoApi
  ? staffSupplierWorkDemoApi
  : {
      ...createCompositeEntityApi('staff-supplier-work', (ids) => `${ids.staffId}/${ids.supplierId}`),
      deleteByStaffId: (staffId) => api.delete(`/staff-supplier-work/staff/${staffId}`)
    };
export const payableAPI = useDemoApi ? payableDemoApi : createEntityApi('payables');

export const reportAPI = {
  generate: async (params) => params,
  export: async (_format, params) => params
};

export default api;
