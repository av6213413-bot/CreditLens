import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    Shield,
    TrendingUp,
    ArrowRight,
    Wallet,
    PiggyBank,
    CreditCard,
    ChevronRight,
    Lightbulb,
    ArrowUpRight,
    ArrowDownRight,
    Crown,
    Sparkles,
    BarChart3,
    Target,
    Loader2
} from 'lucide-react'
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts'
import { scoreAPI, transactionsAPI, loansAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

function Dashboard() {
    const { user, updateUser } = useAuth()
    const [animatedScore, setAnimatedScore] = useState(0)
    const [selectedLoan, setSelectedLoan] = useState(null)
    const [loading, setLoading] = useState(true)
    const [scoreData, setScoreData] = useState(null)
    const [transactions, setTransactions] = useState([])
    const [loanOffers, setLoanOffers] = useState([])
    const [tips, setTips] = useState([])

    // Generate particles
    const particles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 4}s`
    }))

    // Fetch data on mount
    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        setLoading(true)
        try {
            // Fetch score
            const score = await scoreAPI.getScore()
            setScoreData(score)
            if (user && score.score !== user.creditScore) {
                updateUser({ creditScore: score.score })
            }

            // Fetch transactions
            const txData = await transactionsAPI.getAll({ limit: 8 })
            setTransactions(txData.transactions || [])

            // Fetch loan offers
            const loans = await loansAPI.getOffers()
            setLoanOffers(loans.offers || [])

            // Fetch tips
            const tipsData = await scoreAPI.getTips()
            setTips(tipsData.tips || [])
        } catch (error) {
            console.error('Dashboard fetch error:', error)
            // Use default values on error
            setScoreData({ score: 500, breakdown: {} })
        }
        setLoading(false)
    }

    // Load demo data if no transactions
    const loadDemoData = async () => {
        try {
            await transactionsAPI.loadDemo()
            fetchDashboardData()
        } catch (error) {
            console.error('Failed to load demo:', error)
        }
    }

    // Animate score
    useEffect(() => {
        if (!scoreData) return

        const target = scoreData.score || 500
        const duration = 2000
        const steps = 60
        const increment = target / steps
        let current = 0

        const timer = setInterval(() => {
            current += increment
            if (current >= target) {
                setAnimatedScore(target)
                clearInterval(timer)
            } else {
                setAnimatedScore(Math.floor(current))
            }
        }, duration / steps)

        return () => clearInterval(timer)
    }, [scoreData])

    const getScoreColor = (score) => {
        if (score >= 750) return '#10B981'
        if (score >= 650) return '#fbbf24'
        if (score >= 550) return '#F59E0B'
        return '#EF4444'
    }

    const getScoreLabel = (score) => {
        if (score >= 750) return 'Excellent'
        if (score >= 650) return 'Good'
        if (score >= 550) return 'Fair'
        return 'Needs Improvement'
    }

    const scorePercentage = (animatedScore / 850) * 100
    const circumference = 2 * Math.PI * 120
    const strokeDashoffset = circumference - (scorePercentage / 100) * circumference

    // Calculate monthly data for charts
    const getMonthlyData = () => {
        const monthlyMap = {}
        transactions.forEach(tx => {
            const month = new Date(tx.date).toLocaleString('default', { month: 'short' })
            if (!monthlyMap[month]) {
                monthlyMap[month] = { month, income: 0, expenses: 0 }
            }
            if (tx.type === 'credit') {
                monthlyMap[month].income += tx.amount
            } else {
                monthlyMap[month].expenses += tx.amount
            }
        })
        return Object.values(monthlyMap).slice(-6)
    }

    // Calculate spending categories
    const getSpendingCategories = () => {
        const catMap = {}
        const colors = ['#7c4dbd', '#fbbf24', '#10B981', '#EF4444', '#3B82F6', '#8B5CF6']
        transactions.filter(t => t.type === 'debit').forEach(tx => {
            const cat = tx.category || 'Other'
            if (!catMap[cat]) {
                catMap[cat] = { name: cat, value: 0, color: colors[Object.keys(catMap).length % colors.length] }
            }
            catMap[cat].value += tx.amount
        })
        return Object.values(catMap).slice(0, 6)
    }

    const monthlyIncome = getMonthlyData()
    const spendingCategories = getSpendingCategories()

    // Calculate totals
    const totalIncome = transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0)
    const totalExpenses = transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0)
    const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0

    if (loading) {
        return (
            <div className="dashboard loading-state">
                <Loader2 size={48} className="spin" />
                <p>Loading your dashboard...</p>
            </div>
        )
    }

    return (
        <div className="dashboard">
            {/* Liquid Background */}
            <div className="liquid-bg">
                <div className="liquid-blob liquid-blob-1"></div>
                <div className="liquid-blob liquid-blob-2"></div>
            </div>

            {/* Particles */}
            <div className="particles">
                {particles.map(p => (
                    <div
                        key={p.id}
                        className="particle"
                        style={{
                            left: p.left,
                            top: p.top,
                            animationDelay: p.delay,
                            animationDuration: p.duration
                        }}
                    />
                ))}
            </div>

            <main className="dashboard-main">
                <div className="container">
                    {/* No Data State */}
                    {transactions.length === 0 && (
                        <div className="no-data-banner card">
                            <div className="no-data-content">
                                <Sparkles size={32} />
                                <div>
                                    <h3>No Transaction Data Yet</h3>
                                    <p>Load demo data to see your dashboard in action</p>
                                </div>
                            </div>
                            <button className="btn btn-primary" onClick={loadDemoData}>
                                Load Demo Data <ArrowRight size={16} />
                            </button>
                        </div>
                    )}

                    {/* Score Section */}
                    <section className="score-section">
                        <div className="score-card card animate-glow">
                            <div className="score-visual">
                                <svg className="score-ring" viewBox="0 0 280 280">
                                    <defs>
                                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#7c4dbd" />
                                            <stop offset="100%" stopColor="#fbbf24" />
                                        </linearGradient>
                                    </defs>
                                    <circle
                                        className="score-ring-bg"
                                        cx="140"
                                        cy="140"
                                        r="120"
                                        strokeWidth="16"
                                        fill="none"
                                    />
                                    <circle
                                        className="score-ring-progress"
                                        cx="140"
                                        cy="140"
                                        r="120"
                                        strokeWidth="16"
                                        fill="none"
                                        stroke="url(#scoreGradient)"
                                        style={{
                                            strokeDasharray: circumference,
                                            strokeDashoffset: strokeDashoffset,
                                        }}
                                    />
                                </svg>
                                <div className="score-center">
                                    <Sparkles size={24} className="score-sparkle" />
                                    <span className="score-value">{animatedScore}</span>
                                    <span className="score-label" style={{ color: getScoreColor(animatedScore) }}>
                                        {getScoreLabel(animatedScore)}
                                    </span>
                                    <span className="score-range">out of 850</span>
                                </div>
                            </div>
                            <div className="score-details">
                                <h2>Your Credit Score</h2>
                                <p>Based on analysis of {transactions.length} transactions</p>
                                <div className="score-factors">
                                    {scoreData?.breakdown && Object.entries(scoreData.breakdown).slice(0, 4).map(([key, data]) => (
                                        <div className="factor" key={key}>
                                            <div className="factor-header">
                                                <span>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                <span className={`factor-value ${data.score >= 70 ? 'good' : 'fair'}`}>
                                                    {data.score}%
                                                </span>
                                            </div>
                                            <div className="factor-bar">
                                                <div className="factor-fill" style={{ width: `${data.score}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Stats Row */}
                    <section className="stats-row">
                        <div className="stat-card card">
                            <div className="stat-icon income">
                                <Wallet size={24} />
                            </div>
                            <div className="stat-info">
                                <span className="stat-label">Total Income</span>
                                <span className="stat-value-num">₹{totalIncome.toLocaleString()}</span>
                                <span className="stat-change positive">
                                    <ArrowUpRight size={14} /> From {transactions.filter(t => t.type === 'credit').length} sources
                                </span>
                            </div>
                        </div>
                        <div className="stat-card card">
                            <div className="stat-icon eligible">
                                <CreditCard size={24} />
                            </div>
                            <div className="stat-info">
                                <span className="stat-label" style={{ color: '#fbbf24' }}>Eligible Amount</span>
                                <span className="stat-value-num">₹{(scoreData?.loanEligibility?.maxAmount || 0).toLocaleString()}</span>
                                <span className="stat-change gold">Based on Credit Score</span>
                            </div>
                        </div>
                        <div className="stat-card card">
                            <div className="stat-icon savings">
                                <PiggyBank size={24} />
                            </div>
                            <div className="stat-info">
                                <span className="stat-label">Savings Rate</span>
                                <span className="stat-value-num">{savingsRate}%</span>
                                <span className={`stat-change ${savingsRate >= 15 ? 'positive' : 'negative'}`}>
                                    {savingsRate >= 15 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {savingsRate >= 15 ? 'Above average' : 'Improve savings'}
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Charts Row */}
                    {transactions.length > 0 && (
                        <section className="charts-row">
                            <div className="chart-card card">
                                <div className="chart-header">
                                    <BarChart3 size={20} />
                                    <h3>Income vs Expenses</h3>
                                </div>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={260}>
                                        <AreaChart data={monthlyIncome}>
                                            <defs>
                                                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                            <XAxis dataKey="month" stroke="#8b7aa8" fontSize={12} />
                                            <YAxis stroke="#8b7aa8" fontSize={12} tickFormatter={(v) => `₹${v / 1000}k`} />
                                            <Tooltip
                                                contentStyle={{
                                                    background: 'rgba(26, 11, 46, 0.95)',
                                                    border: '1px solid rgba(255,255,255,0.1)',
                                                    borderRadius: '12px'
                                                }}
                                                formatter={(value) => [`₹${value.toLocaleString()}`, '']}
                                            />
                                            <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={3} fill="url(#incomeGradient)" name="Income" />
                                            <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={3} fill="url(#expenseGradient)" name="Expenses" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className="chart-card card">
                                <div className="chart-header">
                                    <PiggyBank size={20} />
                                    <h3>Spending Breakdown</h3>
                                </div>
                                <div className="chart-container pie-container">
                                    <div style={{ width: '200px', height: '200px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={spendingCategories}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={50}
                                                    outerRadius={80}
                                                    paddingAngle={3}
                                                    dataKey="value"
                                                >
                                                {spendingCategories.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                content={({ active, payload }) => {
                                                    if (active && payload && payload.length) {
                                                        const data = payload[0].payload;
                                                        return (
                                                            <div style={{
                                                                background: 'rgba(26, 11, 46, 0.98)',
                                                                border: '1px solid rgba(251, 191, 36, 0.4)',
                                                                borderRadius: '10px',
                                                                padding: '12px 16px',
                                                                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                                                            }}>
                                                                <p style={{
                                                                    margin: '0 0 6px 0',
                                                                    fontSize: '14px',
                                                                    fontWeight: '600',
                                                                    color: data.color
                                                                }}>
                                                                    {data.name}
                                                                </p>
                                                                <p style={{
                                                                    margin: 0,
                                                                    fontSize: '16px',
                                                                    fontWeight: '700',
                                                                    color: '#ffffff'
                                                                }}>
                                                                    ₹{data.value.toLocaleString()}
                                                                </p>
                                                            </div>
                                                        );
                                                    }
                                                    return null;
                                                }}
                                            />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                    <div className="pie-legend">
                                        {spendingCategories.map((cat, i) => (
                                            <div key={i} className="legend-item">
                                                <span className="legend-color" style={{ background: cat.color }}></span>
                                                <span className="legend-label" style={{ color: '#ffffff' }}>{cat.name}</span>
                                                <span className="legend-value" style={{ color: '#ffffff' }}>₹{cat.value.toLocaleString()}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Loan Offers Section */}
                    {loanOffers.length > 0 && (
                        <section className="loans-section">
                            <div className="section-header-inline">
                                <div className="section-icon">
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <h3>Personalized Loan Offers</h3>
                                    <p>Pre-approved based on your Credit Score</p>
                                </div>
                            </div>
                            <div className="loans-grid">
                                {loanOffers.map((loan) => (
                                    <div
                                        key={loan.id}
                                        className={`loan-card ${selectedLoan === loan.id ? 'selected' : ''}`}
                                        onClick={() => setSelectedLoan(loan.id)}
                                    >
                                        {loan.highlight && (
                                            <span className="loan-badge">{loan.highlight}</span>
                                        )}
                                        <div className="loan-type">{loan.type}</div>
                                        <div className="loan-amount">₹{loan.amount?.toLocaleString()}</div>
                                        <div className="loan-details">
                                            <div className="loan-detail">
                                                <span className="detail-label">Interest</span>
                                                <span className="detail-value">{loan.interest}% p.a.</span>
                                            </div>
                                            <div className="loan-detail">
                                                <span className="detail-label">Tenure</span>
                                                <span className="detail-value">{loan.tenure}</span>
                                            </div>
                                            <div className="loan-detail">
                                                <span className="detail-label">EMI</span>
                                                <span className="detail-value">₹{loan.emi?.toLocaleString()}/mo</span>
                                            </div>
                                        </div>
                                        <button className="loan-apply">
                                            Apply Now <ArrowRight size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Tips & Transactions Row */}
                    <section className="bottom-row">
                        <div className="tips-card card">
                            <h3><Lightbulb size={20} /> Ways to Improve Your Score</h3>
                            <div className="tips-list">
                                {tips.slice(0, 3).map((tip, i) => (
                                    <div key={i} className={`tip-item ${tip.completed ? 'completed' : ''}`}>
                                        <div className="tip-icon">
                                            <Target size={18} />
                                        </div>
                                        <div>
                                            <strong>{tip.title}</strong>
                                            <p>{tip.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="transactions-card card">
                            <div className="transactions-header">
                                <h3>Recent Transactions</h3>
                                <Link to="/transactions" className="view-all">View All <ChevronRight size={16} /></Link>
                            </div>
                            <div className="transactions-list">
                                {transactions.slice(0, 8).map((tx) => (
                                    <div key={tx.id} className="transaction-item">
                                        <div className={`tx-icon ${tx.type}`}>
                                            {tx.type === 'credit' ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                                        </div>
                                        <div className="tx-info">
                                            <span className="tx-description">{tx.description}</span>
                                            <span className="tx-date">{tx.date}</span>
                                        </div>
                                        <div className={`tx-amount ${tx.type}`}>
                                            {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}

export default Dashboard
