/**
 * Credit Score Calculation Algorithm
 * 
 * Score Range: 300-850 (similar to credit scores)
 * 
 * Factors:
 * 1. Income Consistency (30%) - Regular income patterns
 * 2. Expense Ratio (25%) - Income vs expenses
 * 3. Transaction Volume (20%) - Activity level
 * 4. Payment History (15%) - Bill payments on time
 * 5. Account Age (10%) - History length
 */

// Calculate Credit Score from transactions
export const calculateCreditScore = (transactions) => {
    if (!transactions || transactions.length === 0) {
        return { score: 500, breakdown: getDefaultBreakdown() }
    }

    const breakdown = {
        incomeConsistency: calculateIncomeConsistency(transactions),
        expenseRatio: calculateExpenseRatio(transactions),
        transactionVolume: calculateTransactionVolume(transactions),
        paymentHistory: calculatePaymentHistory(transactions),
        accountAge: calculateAccountAge(transactions)
    }

    // Weighted score calculation
    const weightedScore =
        (breakdown.incomeConsistency.score * 0.30) +
        (breakdown.expenseRatio.score * 0.25) +
        (breakdown.transactionVolume.score * 0.20) +
        (breakdown.paymentHistory.score * 0.15) +
        (breakdown.accountAge.score * 0.10)

    // Normalize to 300-850 range
    const score = Math.round(300 + (weightedScore / 100) * 550)

    return {
        score: Math.min(850, Math.max(300, score)),
        breakdown,
        rating: getScoreRating(score),
        insights: generateInsights(breakdown)
    }
}

// Income Consistency (0-100)
const calculateIncomeConsistency = (transactions) => {
    const incomes = transactions
        .filter(t => t.type === 'credit')
        .map(t => t.amount)

    if (incomes.length < 2) {
        return { score: 50, label: 'Limited Data' }
    }

    const avg = incomes.reduce((a, b) => a + b, 0) / incomes.length
    const variance = incomes.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / incomes.length
    const cv = Math.sqrt(variance) / avg // Coefficient of variation

    // Lower variance = higher score
    const score = Math.max(0, Math.min(100, 100 - (cv * 100)))

    return {
        score: Math.round(score),
        label: score > 70 ? 'Excellent' : score > 50 ? 'Good' : 'Needs Improvement',
        avgIncome: Math.round(avg)
    }
}

// Expense Ratio (0-100)
const calculateExpenseRatio = (transactions) => {
    const totalIncome = transactions
        .filter(t => t.type === 'credit')
        .reduce((sum, t) => sum + t.amount, 0)

    const totalExpense = transactions
        .filter(t => t.type === 'debit')
        .reduce((sum, t) => sum + t.amount, 0)

    if (totalIncome === 0) {
        return { score: 30, label: 'No Income', ratio: 0 }
    }

    const ratio = totalExpense / totalIncome

    // Ideal ratio is 0.6-0.8 (saving 20-40%)
    let score
    if (ratio < 0.5) score = 100  // Excellent saver
    else if (ratio < 0.7) score = 90
    else if (ratio < 0.85) score = 75
    else if (ratio < 1) score = 55
    else score = 30  // Spending more than earning

    return {
        score,
        label: ratio < 0.7 ? 'Healthy' : ratio < 1 ? 'Manageable' : 'Critical',
        ratio: Math.round(ratio * 100),
        savings: Math.round((1 - ratio) * totalIncome)
    }
}

// Transaction Volume (0-100)
const calculateTransactionVolume = (transactions) => {
    const count = transactions.length

    // More transactions = more data = better trust
    let score
    if (count >= 100) score = 100
    else if (count >= 50) score = 85
    else if (count >= 30) score = 70
    else if (count >= 15) score = 55
    else score = 40

    return {
        score,
        label: count >= 50 ? 'High Activity' : count >= 20 ? 'Moderate' : 'Low Activity',
        count
    }
}

// Payment History (0-100)
const calculatePaymentHistory = (transactions) => {
    const billPayments = transactions.filter(t =>
        t.type === 'debit' &&
        t.category &&
        ['utilities', 'rent', 'bills', 'emi', 'insurance'].some(cat =>
            t.category.toLowerCase().includes(cat)
        )
    )

    if (billPayments.length === 0) {
        return { score: 60, label: 'No Bill Data', onTimePercent: 'N/A' }
    }

    // Assume all recorded payments are on-time for mock (real would check dates)
    const onTimePercent = 95 + Math.random() * 5
    const score = Math.round(onTimePercent)

    return {
        score,
        label: score >= 90 ? 'Excellent' : score >= 75 ? 'Good' : 'Needs Attention',
        onTimePercent: Math.round(onTimePercent)
    }
}

// Account Age (0-100)
const calculateAccountAge = (transactions) => {
    if (transactions.length === 0) {
        return { score: 30, label: 'New Account', months: 0 }
    }

    const dates = transactions.map(t => new Date(t.date))
    const oldest = Math.min(...dates)
    const newest = Math.max(...dates)
    const months = Math.round((newest - oldest) / (1000 * 60 * 60 * 24 * 30))

    let score
    if (months >= 24) score = 100
    else if (months >= 12) score = 85
    else if (months >= 6) score = 70
    else if (months >= 3) score = 55
    else score = 40

    return {
        score,
        label: months >= 12 ? 'Established' : months >= 6 ? 'Growing' : 'New',
        months
    }
}

// Get score rating
const getScoreRating = (score) => {
    if (score >= 750) return { level: 'Excellent', color: '#10B981' }
    if (score >= 700) return { level: 'Good', color: '#fbbf24' }
    if (score >= 650) return { level: 'Fair', color: '#f59e0b' }
    if (score >= 550) return { level: 'Poor', color: '#ef4444' }
    return { level: 'Very Poor', color: '#dc2626' }
}

// Generate insights based on breakdown
const generateInsights = (breakdown) => {
    const insights = []

    if (breakdown.incomeConsistency.score < 60) {
        insights.push({
            type: 'warning',
            title: 'Irregular Income',
            message: 'Your income varies significantly. Consider diversifying income sources.'
        })
    }

    if (breakdown.expenseRatio.ratio > 85) {
        insights.push({
            type: 'alert',
            title: 'High Spending',
            message: 'You\'re spending more than 85% of your income. Try to reduce expenses.'
        })
    }

    if (breakdown.transactionVolume.count < 20) {
        insights.push({
            type: 'info',
            title: 'Limited History',
            message: 'More transaction data would help improve your score accuracy.'
        })
    }

    if (breakdown.incomeConsistency.score >= 80) {
        insights.push({
            type: 'success',
            title: 'Consistent Income',
            message: 'Great job maintaining regular income patterns!'
        })
    }

    return insights
}

// Default breakdown for new users
const getDefaultBreakdown = () => ({
    incomeConsistency: { score: 50, label: 'No Data' },
    expenseRatio: { score: 50, label: 'No Data' },
    transactionVolume: { score: 30, label: 'No Transactions' },
    paymentHistory: { score: 50, label: 'No Data' },
    accountAge: { score: 30, label: 'New Account' }
})

// Get loan eligibility based on score
export const getLoanEligibility = (score) => {
    if (score >= 750) {
        return {
            eligible: true,
            maxAmount: 500000,
            minInterest: 10,
            offers: ['Premium Loan', 'Flexi Loan', 'Emergency Fund', 'Business Loan']
        }
    } else if (score >= 700) {
        return {
            eligible: true,
            maxAmount: 200000,
            minInterest: 12,
            offers: ['Flexi Loan', 'Emergency Fund', 'Personal Loan']
        }
    } else if (score >= 650) {
        return {
            eligible: true,
            maxAmount: 100000,
            minInterest: 15,
            offers: ['Emergency Fund', 'Starter Loan']
        }
    } else if (score >= 550) {
        return {
            eligible: true,
            maxAmount: 50000,
            minInterest: 18,
            offers: ['Starter Loan']
        }
    }
    return {
        eligible: false,
        maxAmount: 0,
        minInterest: 0,
        offers: [],
        message: 'Score too low. Upload more transactions to improve.'
    }
}
