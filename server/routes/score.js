import express from 'express'
import { authMiddleware } from '../middleware/auth.js'
import { getTransactions, updateUser, getUser } from '../services/storage.js'
import { calculateCreditScore, getLoanEligibility } from '../services/scoring.js'

const router = express.Router()

// Get Credit Score
router.get('/', authMiddleware, (req, res) => {
    try {
        const transactions = getTransactions(req.user.userId)
        const result = calculateCreditScore(transactions)

        // Update user's score
        updateUser(req.user.phone, { creditScore: result.score })

        res.json({
            success: true,
            score: result.score,
            rating: result.rating,
            breakdown: result.breakdown,
            insights: result.insights,
            loanEligibility: getLoanEligibility(result.score),
            lastUpdated: new Date().toISOString()
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Get score history (mock for now)
router.get('/history', authMiddleware, (req, res) => {
    try {
        const user = getUser(req.user.phone)
        const currentScore = user?.creditScore || 500

        // Generate mock history
        const history = []
        for (let i = 5; i >= 0; i--) {
            const date = new Date()
            date.setMonth(date.getMonth() - i)

            // Slight variations for realistic history
            const variation = Math.floor(Math.random() * 40) - 20
            history.push({
                month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
                score: Math.min(850, Math.max(300, currentScore - (i * 15) + variation))
            })
        }

        res.json({
            success: true,
            history,
            currentScore
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Get improvement tips
router.get('/tips', authMiddleware, (req, res) => {
    try {
        const transactions = getTransactions(req.user.userId)
        const result = calculateCreditScore(transactions)

        const tips = [
            {
                id: 1,
                category: 'income',
                title: 'Increase Regular Income',
                description: 'Consistent income from multiple sources improves your score',
                impact: 'high',
                completed: result.breakdown.incomeConsistency.score >= 70
            },
            {
                id: 2,
                category: 'savings',
                title: 'Save 20% of Income',
                description: 'Lower expense ratio shows financial discipline',
                impact: 'high',
                completed: result.breakdown.expenseRatio.ratio < 80
            },
            {
                id: 3,
                category: 'bills',
                title: 'Pay Bills On Time',
                description: 'Regular bill payments boost payment history score',
                impact: 'medium',
                completed: result.breakdown.paymentHistory.score >= 80
            },
            {
                id: 4,
                category: 'activity',
                title: 'Use UPI Regularly',
                description: 'More transaction data helps us understand your finances',
                impact: 'medium',
                completed: result.breakdown.transactionVolume.score >= 70
            },
            {
                id: 5,
                category: 'history',
                title: 'Build Transaction History',
                description: 'Longer history establishes trust',
                impact: 'low',
                completed: result.breakdown.accountAge.months >= 12
            }
        ]

        res.json({
            success: true,
            tips,
            completedCount: tips.filter(t => t.completed).length,
            totalTips: tips.length
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

export default router
