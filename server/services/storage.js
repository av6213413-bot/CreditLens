import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, '..', 'data')

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
}

// File paths
const files = {
    users: path.join(dataDir, 'users.json'),
    transactions: path.join(dataDir, 'transactions.json'),
    loans: path.join(dataDir, 'loans.json'),
    otps: path.join(dataDir, 'otps.json')
}

// Files that should be objects (key-value) vs arrays
const objectFiles = ['users', 'otps']

// Initialize files if they don't exist
Object.entries(files).forEach(([key, filePath]) => {
    if (!fs.existsSync(filePath)) {
        const initial = objectFiles.includes(key) ? {} : []
        fs.writeFileSync(filePath, JSON.stringify(initial, null, 2))
    }
})

// Generic read/write functions
const readData = (file) => {
    try {
        const data = fs.readFileSync(files[file], 'utf-8')
        return JSON.parse(data)
    } catch {
        return objectFiles.includes(file) ? {} : []
    }
}

const writeData = (file, data) => {
    fs.writeFileSync(files[file], JSON.stringify(data, null, 2))
}

// User operations
export const getUser = (phone) => {
    const users = readData('users')
    return users[phone] || null
}

export const createUser = (userData) => {
    const users = readData('users')
    users[userData.phone] = userData
    writeData('users', users)
    return userData
}

export const updateUser = (phone, updates) => {
    const users = readData('users')
    if (users[phone]) {
        users[phone] = { ...users[phone], ...updates }
        writeData('users', users)
        return users[phone]
    }
    return null
}

// Transaction operations
export const getTransactions = (userId) => {
    const transactions = readData('transactions')
    return transactions.filter(t => t.userId === userId)
}

export const addTransactions = (userId, newTransactions) => {
    const transactions = readData('transactions')
    const withUserId = newTransactions.map(t => ({ ...t, userId }))
    transactions.push(...withUserId)
    writeData('transactions', transactions)
    return withUserId
}

// Loan operations
export const getLoans = (userId) => {
    const loans = readData('loans')
    return loans.filter(l => l.userId === userId)
}

export const createLoan = (loanData) => {
    const loans = readData('loans')
    loans.push(loanData)
    writeData('loans', loans)
    return loanData
}

// OTP operations
export const saveOTP = (phone, otp, expiresAt) => {
    const otps = readData('otps')
    otps[phone] = { otp, expiresAt }
    writeData('otps', otps)
}

export const getOTP = (phone) => {
    const otps = readData('otps')
    return otps[phone] || null
}

export const deleteOTP = (phone) => {
    const otps = readData('otps')
    delete otps[phone]
    writeData('otps', otps)
}
