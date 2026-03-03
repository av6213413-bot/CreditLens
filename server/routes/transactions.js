import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import { authMiddleware } from '../middleware/auth.js'
import { getTransactions, addTransactions } from '../services/storage.js'

const router = express.Router()

// Get all transactions for user
router.get('/', authMiddleware, (req, res) => {
    try {
        const { type, category, startDate, endDate, limit = 100, offset = 0 } = req.query

        let transactions = getTransactions(req.user.userId)

        // Apply filters
        if (type) {
            transactions = transactions.filter(t => t.type === type)
        }
        if (category) {
            transactions = transactions.filter(t =>
                t.category?.toLowerCase().includes(category.toLowerCase())
            )
        }
        if (startDate) {
            transactions = transactions.filter(t => new Date(t.date) >= new Date(startDate))
        }
        if (endDate) {
            transactions = transactions.filter(t => new Date(t.date) <= new Date(endDate))
        }

        // Sort by date descending
        transactions.sort((a, b) => new Date(b.date) - new Date(a.date))

        // Calculate summary
        const summary = {
            totalIncome: transactions
                .filter(t => t.type === 'credit')
                .reduce((sum, t) => sum + t.amount, 0),
            totalExpense: transactions
                .filter(t => t.type === 'debit')
                .reduce((sum, t) => sum + t.amount, 0),
            count: transactions.length
        }
        summary.netSavings = summary.totalIncome - summary.totalExpense

        // Paginate
        const paginated = transactions.slice(offset, offset + parseInt(limit))

        res.json({
            success: true,
            transactions: paginated,
            summary,
            pagination: {
                total: transactions.length,
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: offset + paginated.length < transactions.length
            }
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Upload transactions (parse from text or JSON)
router.post('/upload', authMiddleware, (req, res) => {
    try {
        const { transactions, source = 'manual' } = req.body

        if (!transactions || !Array.isArray(transactions)) {
            return res.status(400).json({
                error: true,
                message: 'Transactions array required'
            })
        }

        // Process and validate transactions
        const processed = transactions.map(t => ({
            id: uuidv4(),
            userId: req.user.userId,
            date: t.date || new Date().toISOString().split('T')[0],
            description: t.description || 'Unknown',
            amount: parseFloat(t.amount) || 0,
            type: t.type === 'credit' || t.amount > 0 ? 'credit' : 'debit',
            category: t.category || categorizeTransaction(t.description),
            source,
            createdAt: new Date().toISOString()
        }))

        // Save transactions
        addTransactions(req.user.userId, processed)

        res.status(201).json({
            success: true,
            message: `${processed.length} transactions uploaded`,
            count: processed.length
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Upload demo data
router.post('/demo', authMiddleware, (req, res) => {
    try {
        const demoTransactions = generateDemoTransactions()

        addTransactions(req.user.userId, demoTransactions.map(t => ({
            ...t,
            id: uuidv4(),
            userId: req.user.userId
        })))

        res.status(201).json({
            success: true,
            message: `${demoTransactions.length} demo transactions added`,
            count: demoTransactions.length
        })
    } catch (error) {
        res.status(500).json({ error: true, message: error.message })
    }
})

// Helper: Auto-categorize transaction
function categorizeTransaction(description) {
    const desc = description?.toLowerCase() || ''

    if (desc.includes('swiggy') || desc.includes('zomato') || desc.includes('food')) return 'Food'
    if (desc.includes('uber') || desc.includes('ola') || desc.includes('rapido')) return 'Transport'
    if (desc.includes('amazon') || desc.includes('flipkart') || desc.includes('myntra')) return 'Shopping'
    if (desc.includes('electricity') || desc.includes('gas') || desc.includes('water')) return 'Utilities'
    if (desc.includes('rent')) return 'Rent'
    if (desc.includes('salary') || desc.includes('payment')) return 'Income'
    if (desc.includes('emi') || desc.includes('loan')) return 'EMI'

    return 'Other'
}

// Helper: Generate demo transactions
function generateDemoTransactions() {
    const transactions = []
    const today = new Date()

    // Generate 6 months of data
    for (let month = 0; month < 6; month++) {
        const monthDate = new Date(today)
        monthDate.setMonth(monthDate.getMonth() - month)

        // Income (2-4 per month)
        const incomeCount = 2 + Math.floor(Math.random() * 3)
        for (let i = 0; i < incomeCount; i++) {
            const day = 1 + Math.floor(Math.random() * 28)
            transactions.push({
                date: `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
                description: ['Swiggy Delivery Payment', 'Zomato Earnings', 'Uber Ride Payout', 'Delivery Bonus'][Math.floor(Math.random() * 4)],
                amount: 8000 + Math.floor(Math.random() * 12000),
                type: 'credit',
                category: 'Income'
            })
        }

        // Expenses (10-20 per month)
        const expenseCount = 10 + Math.floor(Math.random() * 11)
        const expenseTypes = [
            { desc: 'Swiggy Food Order', cat: 'Food', range: [150, 500] },
            { desc: 'Petrol - HP', cat: 'Transport', range: [200, 800] },
            { desc: 'Amazon Purchase', cat: 'Shopping', range: [500, 3000] },
            { desc: 'Electricity Bill', cat: 'Utilities', range: [800, 2000] },
            { desc: 'Mobile Recharge', cat: 'Utilities', range: [199, 599] },
            { desc: 'Rent Payment', cat: 'Rent', range: [8000, 15000] },
            { desc: 'Grocery Store', cat: 'Food', range: [500, 2000] }
        ]

        for (let i = 0; i < expenseCount; i++) {
            const expense = expenseTypes[Math.floor(Math.random() * expenseTypes.length)]
            const day = 1 + Math.floor(Math.random() * 28)
            transactions.push({
                date: `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
                description: expense.desc,
                amount: expense.range[0] + Math.floor(Math.random() * (expense.range[1] - expense.range[0])),
                type: 'debit',
                category: expense.cat
            })
        }
    }

    return transactions
}

export default router
