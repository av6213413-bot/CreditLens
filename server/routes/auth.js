import express from 'express'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { sendOTP, verifyOTP } from '../services/otp.js'
import { getUser, createUser } from '../services/storage.js'
import { generateToken } from '../middleware/auth.js'

const router = express.Router()

// Send OTP
router.post('/send-otp', async (req, res) => {
    try {
        const { phone } = req.body

        if (!phone || phone.length < 10) {
            return res.status(400).json({ error: true, message: 'Valid phone number required' })
        }

        const result = await sendOTP(phone)

        res.json({
            success: true,
            message: result.message,
            // Include mock OTP in development for testing
            ...(result.mockOtp && { mockOtp: result.mockOtp })
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message || 'Failed to send OTP' })
    }
})

// Verify OTP
router.post('/verify-otp', (req, res) => {
    try {
        const { phone, otp } = req.body

        if (!phone || !otp) {
            return res.status(400).json({ error: true, message: 'Phone and OTP required' })
        }

        const result = verifyOTP(phone, otp)

        if (!result.valid) {
            return res.status(400).json({ error: true, message: result.message })
        }

        // Check if user exists
        const existingUser = getUser(phone)

        res.json({
            success: true,
            message: result.message,
            userExists: !!existingUser,
            user: existingUser ? { name: existingUser.name, phone: existingUser.phone } : null
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message || 'Verification failed' })
    }
})

// Signup
router.post('/signup', async (req, res) => {
    try {
        const { phone, name, email, password } = req.body

        if (!phone || !name || !password) {
            return res.status(400).json({ error: true, message: 'Phone, name, and password required' })
        }

        // Check if user already exists
        if (getUser(phone)) {
            return res.status(400).json({ error: true, message: 'User already exists' })
        }

        // Hash password with timeout (using 8 rounds for faster hashing on Railway)
        let hashedPassword
        try {
            hashedPassword = await Promise.race([
                bcrypt.hash(password, 8),
                new Promise((_, reject) => setTimeout(() => reject(new Error('Password hashing timeout')), 10000))
            ])
        } catch (hashError) {
            console.error('Hash error:', hashError)
            return res.status(500).json({ error: true, message: 'Password processing failed' })
        }

        // Create user
        const userId = uuidv4()
        const user = createUser({
            id: userId,
            phone,
            name,
            email: email || '',
            password: hashedPassword,
            creditScore: 500, // Starting score
            createdAt: new Date().toISOString(),
            kycStatus: 'pending'
        })

        // Generate token
        const token = generateToken(userId, phone)

        res.status(201).json({
            success: true,
            message: 'Account created successfully',
            token,
            user: {
                id: userId,
                name: user.name,
                phone: user.phone,
                email: user.email,
                creditScore: user.creditScore
            }
        })
    } catch (error) {
        console.error('Signup error:', error)
        res.status(500).json({ error: true, message: error.message || 'Signup failed' })
    }
})

// Login with password
router.post('/login', async (req, res) => {
    try {
        const { phone, password } = req.body

        if (!phone || !password) {
            return res.status(400).json({ error: true, message: 'Phone and password required' })
        }

        const user = getUser(phone)

        if (!user) {
            return res.status(401).json({ error: true, message: 'User not found' })
        }

        let isValidPassword
        try {
            isValidPassword = await Promise.race([
                bcrypt.compare(password, user.password),
                new Promise((_, reject) => setTimeout(() => reject(new Error('Password comparison timeout')), 10000))
            ])
        } catch (compareError) {
            console.error('Compare error:', compareError)
            return res.status(500).json({ error: true, message: 'Password verification failed' })
        }

        if (!isValidPassword) {
            return res.status(401).json({ error: true, message: 'Invalid password' })
        }

        const token = generateToken(user.id, phone)

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                creditScore: user.creditScore
            }
        })
    } catch (error) {
        console.error('Login error:', error)
        res.status(500).json({ error: true, message: error.message || 'Login failed' })
    }
})

// Login with OTP (after verify-otp)
router.post('/login-otp', (req, res) => {
    try {
        const { phone } = req.body

        const user = getUser(phone)

        if (!user) {
            return res.status(401).json({ error: true, message: 'User not found' })
        }

        const token = generateToken(user.id, phone)

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                creditScore: user.creditScore
            }
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message || 'Login failed' })
    }
})

export default router
