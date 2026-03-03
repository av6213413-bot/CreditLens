import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import { authMiddleware } from '../middleware/auth.js'
import { getLoans, createLoan, getUser } from '../services/storage.js'
import { getLoanEligibility } from '../services/scoring.js'

const router = express.Router()

// Get loan offers
router.get('/offers', authMiddleware, (req, res) => {
    try {
        const user = getUser(req.user.phone)
        const eligibility = getLoanEligibility(user?.creditScore || 500)

        if (!eligibility.eligible) {
            return res.json({
                success: true,
                eligible: false,
                message: eligibility.message,
                offers: []
            })
        }

        // Generate personalized offers
        const offers = []

        if (eligibility.offers.includes('Premium Loan')) {
            offers.push({
                id: 'premium',
                type: 'Premium Loan',
                amount: Math.min(500000, eligibility.maxAmount),
                interest: eligibility.minInterest,
                tenure: '24 months',
                emi: Math.round((500000 * 1.10) / 24),
                highlight: 'Best Offer',
                features: ['Lowest interest', 'Flexible EMI', 'No prepayment charges']
            })
        }

        if (eligibility.offers.includes('Flexi Loan')) {
            offers.push({
                id: 'flexi',
                type: 'Flexi Loan',
                amount: Math.min(200000, eligibility.maxAmount),
                interest: eligibility.minInterest + 2,
                tenure: '12 months',
                emi: Math.round((200000 * 1.12) / 12),
                highlight: 'Popular',
                features: ['Withdraw as needed', 'Pay interest on used amount']
            })
        }

        if (eligibility.offers.includes('Emergency Fund')) {
            offers.push({
                id: 'emergency',
                type: 'Emergency Fund',
                amount: Math.min(50000, eligibility.maxAmount),
                interest: eligibility.minInterest + 4,
                tenure: '6 months',
                emi: Math.round((50000 * 1.08) / 6),
                highlight: 'Instant',
                features: ['Disbursal in 1 hour', 'Minimal documentation']
            })
        }

        if (eligibility.offers.includes('Starter Loan')) {
            offers.push({
                id: 'starter',
                type: 'Starter Loan',
                amount: Math.min(25000, eligibility.maxAmount),
                interest: eligibility.minInterest + 6,
                tenure: '3 months',
                emi: Math.round((25000 * 1.05) / 3),
                highlight: 'Quick',
                features: ['Build credit history', 'Easy approval']
            })
        }

        res.json({
            success: true,
            eligible: true,
            creditScore: user?.creditScore || 500,
            maxEligibleAmount: eligibility.maxAmount,
            offers
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Apply for loan
router.post('/apply', authMiddleware, (req, res) => {
    try {
        const { offerId, amount, tenure, purpose } = req.body

        if (!offerId || !amount) {
            return res.status(400).json({
                error: true,
                message: 'Offer ID and amount required'
            })
        }

        const user = getUser(req.user.phone)
        const eligibility = getLoanEligibility(user?.creditScore || 500)

        if (!eligibility.eligible) {
            return res.status(400).json({
                error: true,
                message: 'Not eligible for loan'
            })
        }

        if (amount > eligibility.maxAmount) {
            return res.status(400).json({
                error: true,
                message: `Maximum eligible amount is ₹${eligibility.maxAmount}`
            })
        }

        // Create loan application
        const loan = createLoan({
            id: uuidv4(),
            userId: req.user.userId,
            offerId,
            amount: parseFloat(amount),
            tenure: tenure || '12 months',
            interest: eligibility.minInterest,
            purpose: purpose || 'Personal',
            status: 'pending',
            appliedAt: new Date().toISOString(),
            emi: Math.round((amount * (1 + eligibility.minInterest / 100)) / 12)
        })

        res.status(201).json({
            success: true,
            message: 'Loan application submitted',
            loan: {
                id: loan.id,
                amount: loan.amount,
                status: loan.status,
                estimatedApproval: '24-48 hours'
            }
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Get user's loans
router.get('/', authMiddleware, (req, res) => {
    try {
        const loans = getLoans(req.user.userId)

        res.json({
            success: true,
            loans,
            activeCount: loans.filter(l => l.status === 'active').length,
            totalBorrowed: loans
                .filter(l => l.status === 'active' || l.status === 'completed')
                .reduce((sum, l) => sum + l.amount, 0)
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Get single loan details
router.get('/:id', authMiddleware, (req, res) => {
    try {
        const loans = getLoans(req.user.userId)
        const loan = loans.find(l => l.id === req.params.id)

        if (!loan) {
            return res.status(404).json({ error: true, message: 'Loan not found' })
        }

        res.json({
            success: true,
            loan
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

export default router
