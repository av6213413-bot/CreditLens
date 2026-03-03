import express from 'express'
import bcrypt from 'bcryptjs'
import { authMiddleware } from '../middleware/auth.js'
import { getUser, updateUser } from '../services/storage.js'

const router = express.Router()

// Get profile
router.get('/profile', authMiddleware, (req, res) => {
    try {
        const user = getUser(req.user.phone)

        if (!user) {
            return res.status(404).json({ error: true, message: 'User not found' })
        }

        res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                creditScore: user.creditScore,
                kycStatus: user.kycStatus,
                createdAt: user.createdAt,
                location: user.location || '',
                occupation: user.occupation || '',
                avatar: user.avatar || null
            }
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Update profile
router.put('/profile', authMiddleware, (req, res) => {
    try {
        const { name, email, location, occupation, avatar } = req.body

        const updates = {}
        if (name) updates.name = name
        if (email) updates.email = email
        if (location !== undefined) updates.location = location
        if (occupation !== undefined) updates.occupation = occupation
        if (avatar !== undefined) updates.avatar = avatar

        const user = updateUser(req.user.phone, updates)

        if (!user) {
            return res.status(404).json({ error: true, message: 'User not found' })
        }

        res.json({
            success: true,
            message: 'Profile updated',
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email,
                location: user.location,
                occupation: user.occupation,
                avatar: user.avatar
            }
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Change password
router.put('/change-password', authMiddleware, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: true, message: 'Current and new password required' })
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ error: true, message: 'New password must be at least 6 characters' })
        }

        const user = getUser(req.user.phone)
        if (!user) {
            return res.status(404).json({ error: true, message: 'User not found' })
        }

        // Verify current password
        const isValid = await bcrypt.compare(currentPassword, user.password)
        if (!isValid) {
            return res.status(401).json({ error: true, message: 'Current password is incorrect' })
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 8)
        updateUser(req.user.phone, { password: hashedPassword })

        res.json({ success: true, message: 'Password changed successfully' })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message || 'Password change failed' })
    }
})

// Get settings
router.get('/settings', authMiddleware, (req, res) => {
    try {
        const user = getUser(req.user.phone)

        res.json({
            success: true,
            settings: user.settings || {
                notifications: {
                    email: true,
                    push: true,
                    sms: false,
                    marketing: false
                },
                security: {
                    twoFactor: false,
                    biometric: false
                },
                preferences: {
                    language: 'en',
                    theme: 'dark'
                }
            }
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Update settings
router.put('/settings', authMiddleware, (req, res) => {
    try {
        const { settings } = req.body

        const user = updateUser(req.user.phone, { settings })

        res.json({
            success: true,
            message: 'Settings updated',
            settings: user.settings
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

export default router
