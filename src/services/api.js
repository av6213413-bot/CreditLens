// API Service Layer
const API_BASE = import.meta.env.VITE_API_URL || (
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? 'http://localhost:5001/api'
    : `${window.location.origin}/api`
)

// Token management
export const getToken = () => localStorage.getItem('token')
export const setToken = (token) => localStorage.setItem('token', token)
export const removeToken = () => localStorage.removeItem('token')

// HTTP helper with auth
const request = async (endpoint, options = {}) => {
    const token = getToken()

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers
        }
    }

    const response = await fetch(`${API_BASE}${endpoint}`, config)
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || 'Request failed')
    }

    return data
}

// Auth API
export const authAPI = {
    sendOTP: (phone) =>
        request('/auth/send-otp', {
            method: 'POST',
            body: JSON.stringify({ phone })
        }),

    verifyOTP: (phone, otp) =>
        request('/auth/verify-otp', {
            method: 'POST',
            body: JSON.stringify({ phone, otp })
        }),

    signup: (data) =>
        request('/auth/signup', {
            method: 'POST',
            body: JSON.stringify(data)
        }),

    login: (phone, password) =>
        request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ phone, password })
        }),

    loginWithOTP: (phone) =>
        request('/auth/login-otp', {
            method: 'POST',
            body: JSON.stringify({ phone })
        })
}

// User API
export const userAPI = {
    getProfile: () => request('/user/profile'),

    updateProfile: (data) =>
        request('/user/profile', {
            method: 'PUT',
            body: JSON.stringify(data)
        }),

    getSettings: () => request('/user/settings'),

    updateSettings: (settings) =>
        request('/user/settings', {
            method: 'PUT',
            body: JSON.stringify({ settings })
        }),

    changePassword: (currentPassword, newPassword) =>
        request('/user/change-password', {
            method: 'PUT',
            body: JSON.stringify({ currentPassword, newPassword })
        })
}

// Transactions API
export const transactionsAPI = {
    getAll: (params = {}) => {
        const query = new URLSearchParams(params).toString()
        return request(`/transactions${query ? `?${query}` : ''}`)
    },

    upload: (transactions) =>
        request('/transactions/upload', {
            method: 'POST',
            body: JSON.stringify({ transactions })
        }),

    loadDemo: () =>
        request('/transactions/demo', { method: 'POST' })
}

// Score API
export const scoreAPI = {
    getScore: () => request('/score'),
    getHistory: () => request('/score/history'),
    getTips: () => request('/score/tips')
}

// Loans API
export const loansAPI = {
    getOffers: () => request('/loans/offers'),

    apply: (offerId, amount, tenure, purpose) =>
        request('/loans/apply', {
            method: 'POST',
            body: JSON.stringify({ offerId, amount, tenure, purpose })
        }),

    getMyLoans: () => request('/loans'),
    getLoan: (id) => request(`/loans/${id}`)
}

// Health check
export const checkAPI = () => request('/health')
