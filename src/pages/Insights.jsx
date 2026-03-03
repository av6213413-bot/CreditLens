import { useState, useEffect, useMemo } from 'react'
import {
    TrendingUp,
    PieChart,
    BarChart3,
    Calendar,
    Target,
    Lightbulb,
    ArrowUpRight,
    ArrowDownRight,
    Wallet,
    CreditCard,
    ShoppingBag,
    Home,
    Car,
    Utensils,
    Smartphone,
    Heart,
    AlertTriangle,
    Percent,
    ChevronRight,
    Sparkles,
    Shield,
    Activity,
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
    PieChart as RechartsPie,
    Pie,
    Cell,
    BarChart,
    Bar,
    LineChart,
    Line
} from 'recharts'
import { scoreAPI, transactionsAPI } from '../services/api'
import './Insights.css'

function Insights() {
    const [selectedPeriod, setSelectedPeriod] = useState('6months')
    const [activeCategory, setActiveCategory] = useState(null)
    const [loading, setLoading] = useState(true)
    const [allTransactions, setAllTransactions] = useState([])
    const [scoreData, setScoreData] = useState(null)
    const [scoreHistory, setScoreHistory] = useState([])

    // Fetch data on mount
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            try {
                const [txData, score, history] = await Promise.all([
                    transactionsAPI.getAll({ limit: 1000 }),
                    scoreAPI.getScore(),
                    scoreAPI.getHistory()
                ])
                setAllTransactions(txData.transactions || [])
                setScoreData(score)
                setScoreHistory(history.history || [])
            } catch (error) {
                console.error('Failed to fetch insights data:', error)
            }
            setLoading(false)
        }
        fetchData()
    }, [])

    // Filter data based on selected period
    const getMonthsCount = () => {
        switch (selectedPeriod) {
            case '1month': return 1
            case '3months': return 3
            case '6months': return 6
            case '1year': return 12
            default: return 6
        }
    }

    const monthsCount = getMonthsCount()

    // Build monthly data from real transactions
    const filteredMonthlyData = useMemo(() => {
        if (allTransactions.length === 0) return []

        const cutoffDate = new Date()
        cutoffDate.setMonth(cutoffDate.getMonth() - monthsCount)

        const filtered = allTransactions.filter(t => new Date(t.date) >= cutoffDate)
        const monthlyMap = {}

        filtered.forEach(tx => {
            const d = new Date(tx.date)
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
            const month = d.toLocaleString('default', { month: 'short' })

            if (!monthlyMap[key]) {
                monthlyMap[key] = { month, income: 0, expenses: 0, savings: 0 }
            }
            if (tx.type === 'credit') {
                monthlyMap[key].income += tx.amount
            } else {
                monthlyMap[key].expenses += tx.amount
            }
        })

        return Object.keys(monthlyMap)
            .sort()
            .map(key => {
                const m = monthlyMap[key]
                m.savings = m.income - m.expenses
                return m
            })
    }, [allTransactions, monthsCount])

    // Build category breakdown from real transactions
    const categoryBreakdown = useMemo(() => {
        if (allTransactions.length === 0) return []

        const cutoffDate = new Date()
        cutoffDate.setMonth(cutoffDate.getMonth() - monthsCount)

        const filtered = allTransactions.filter(t => t.type === 'debit' && new Date(t.date) >= cutoffDate)
        const catMap = {}
        const colorMap = {
            'Rent': '#8B5CF6', 'Food': '#06B6D4', 'Transport': '#F59E0B',
            'Utilities': '#10B981', 'Shopping': '#EF4444', 'Income': '#3B82F6',
            'EMI': '#D946EF', 'Other': '#64748B'
        }
        const iconMap = {
            'Rent': Home, 'Food': Utensils, 'Transport': Car, 'Fuel': Car,
            'Utilities': Smartphone, 'Shopping': ShoppingBag, 'EMI': CreditCard,
            'Other': Wallet
        }

        filtered.forEach(tx => {
            const cat = tx.category || 'Other'
            if (!catMap[cat]) {
                catMap[cat] = { name: cat, value: 0, color: colorMap[cat] || '#64748B', icon: iconMap[cat] || Wallet }
            }
            catMap[cat].value += tx.amount
        })

        const sorted = Object.values(catMap).sort((a, b) => b.value - a.value).slice(0, 6)
        const total = sorted.reduce((sum, c) => sum + c.value, 0)
        sorted.forEach(c => { c.percent = total > 0 ? Math.round((c.value / total) * 100) : 0 })
        return sorted
    }, [allTransactions, monthsCount])

    // Filter score history
    const filteredScoreHistory = useMemo(() => {
        return scoreHistory.slice(-monthsCount)
    }, [scoreHistory, monthsCount])

    // Calculate stats
    const stats = useMemo(() => {
        if (filteredMonthlyData.length === 0) {
            return { avgIncome: 0, avgExpenses: 0, savingsRate: 0, totalSpending: 0, scoreChange: 0 }
        }

        const totalIncome = filteredMonthlyData.reduce((sum, m) => sum + m.income, 0)
        const totalExpenses = filteredMonthlyData.reduce((sum, m) => sum + m.expenses, 0)
        const avgIncome = Math.round(totalIncome / filteredMonthlyData.length)
        const avgExpenses = Math.round(totalExpenses / filteredMonthlyData.length)
        const savingsRate = avgIncome > 0 ? Math.round(((avgIncome - avgExpenses) / avgIncome) * 100) : 0
        const totalSpending = categoryBreakdown.reduce((sum, c) => sum + c.value, 0)
        const scoreChange = filteredScoreHistory.length > 1
            ? filteredScoreHistory[filteredScoreHistory.length - 1].score - filteredScoreHistory[0].score
            : 0

        return { avgIncome, avgExpenses, savingsRate, totalSpending, scoreChange }
    }, [filteredMonthlyData, filteredScoreHistory, categoryBreakdown])

    // Dynamic insights
    const insights = useMemo(() => {
        const incomeGrowth = filteredMonthlyData.length > 1
            ? Math.round(((filteredMonthlyData[filteredMonthlyData.length - 1].income - filteredMonthlyData[0].income) / (filteredMonthlyData[0].income || 1)) * 100)
            : 0

        return [
            {
                type: incomeGrowth >= 0 ? 'positive' : 'warning',
                icon: <TrendingUp size={20} />,
                title: incomeGrowth >= 0 ? 'Income Growing' : 'Income Declining',
                description: `Your income has ${incomeGrowth >= 0 ? 'increased' : 'decreased'} by ${Math.abs(incomeGrowth)}% over this period.`,
                action: incomeGrowth >= 0 ? 'Keep up the great work!' : 'Look for additional income sources',
                metric: `${incomeGrowth >= 0 ? '+' : ''}${incomeGrowth}%`
            },
            {
                type: stats.savingsRate >= 20 ? 'positive' : 'warning',
                icon: <AlertTriangle size={20} />,
                title: stats.savingsRate >= 20 ? 'Healthy Spending' : 'Spending Alert',
                description: stats.savingsRate >= 20
                    ? 'Your spending is within healthy limits.'
                    : 'You\'re spending more than 80% of your income.',
                action: stats.savingsRate >= 20 ? 'Great financial discipline!' : 'Consider reducing non-essential expenses',
                metric: `${100 - stats.savingsRate}%`
            },
            {
                type: 'positive',
                icon: <Target size={20} />,
                title: 'Savings Goal',
                description: `You've saved ₹${(stats.avgIncome - stats.avgExpenses).toLocaleString()} on average per month.`,
                action: `${stats.savingsRate}% savings rate!`,
                metric: `${stats.savingsRate}%`
            },
            {
                type: 'info',
                icon: <Lightbulb size={20} />,
                title: 'Score Progress',
                description: `Your Credit Score ${stats.scoreChange >= 0 ? 'improved' : 'changed'} by ${Math.abs(stats.scoreChange)} points in this period.`,
                action: 'Keep paying bills on time',
                metric: `${stats.scoreChange >= 0 ? '+' : ''}${stats.scoreChange} pts`
            }
        ]
    }, [filteredMonthlyData, stats])

    // Weekly spending (from last 7 days of real data)
    const weeklySpending = useMemo(() => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        const dayTotals = {}
        days.forEach(d => { dayTotals[d] = 0 })

        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)

        allTransactions
            .filter(t => t.type === 'debit' && new Date(t.date) >= weekAgo)
            .forEach(tx => {
                const day = days[new Date(tx.date).getDay()]
                dayTotals[day] += tx.amount
            })

        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => ({
            day, amount: dayTotals[day]
        }))
    }, [allTransactions])

    const weeklyTotal = weeklySpending.reduce((sum, d) => sum + d.amount, 0)

    // Top merchants from real data
    const topMerchants = useMemo(() => {
        const cutoffDate = new Date()
        cutoffDate.setMonth(cutoffDate.getMonth() - monthsCount)

        const merchantMap = {}
        allTransactions
            .filter(t => new Date(t.date) >= cutoffDate)
            .forEach(tx => {
                const name = tx.description?.split(' ')[0] || 'Unknown'
                if (!merchantMap[name]) {
                    merchantMap[name] = { name, amount: 0, type: tx.type === 'credit' ? 'income' : 'expense', count: 0 }
                }
                merchantMap[name].amount += tx.amount
                merchantMap[name].count++
            })

        return Object.values(merchantMap).sort((a, b) => b.amount - a.amount).slice(0, 5)
    }, [allTransactions, monthsCount])

    // Financial health metrics
    const financialHealth = useMemo(() => {
        const incomeStability = scoreData?.breakdown?.incomeConsistency?.score || 50
        const billPayments = scoreData?.breakdown?.paymentHistory?.score || 50
        const spendingControl = stats.savingsRate > 0 ? Math.min(100, stats.savingsRate * 3) : 30

        return [
            { name: 'Income Stability', value: incomeStability, fill: '#10B981' },
            { name: 'Savings Rate', value: Math.max(0, stats.savingsRate), fill: '#fbbf24' },
            { name: 'Bill Payments', value: billPayments, fill: '#7c4dbd' },
            { name: 'Spending Control', value: spendingControl, fill: '#06B6D4' }
        ]
    }, [scoreData, stats])

    const healthScore = Math.round(financialHealth.reduce((sum, m) => sum + m.value, 0) / financialHealth.length)

    // Budget vs actual
    const budgetComparison = useMemo(() => {
        const getCategoryTotal = (catName) => {
            return categoryBreakdown.find(c => c.name === catName)?.value || 0
        }

        const avgMonthlyExpense = (cat) => {
            const total = getCategoryTotal(cat)
            return monthsCount > 0 ? Math.round(total / monthsCount) : total
        }

        const items = [
            { category: 'Rent', budget: 12000 },
            { category: 'Food', budget: 4500 },
            { category: 'Transport', budget: 4000 },
            { category: 'Utilities', budget: 5000 },
            { category: 'Shopping', budget: 2500 },
        ].map(item => {
            const actual = avgMonthlyExpense(item.category)
            const percent = item.budget > 0 ? Math.round((actual / item.budget) * 100) : 0
            const status = percent <= 90 ? 'under' : percent <= 105 ? 'on-track' : 'over'
            return { ...item, actual, status }
        })

        // Add savings
        const savingsActual = stats.avgIncome - stats.avgExpenses
        items.push({
            category: 'Savings',
            budget: 8000,
            actual: Math.max(0, savingsActual),
            status: savingsActual >= 8000 ? 'under' : 'over'
        })

        return items
    }, [categoryBreakdown, monthsCount, stats])

    const currentScore = scoreData?.score || 500
    const scoreRating = currentScore >= 750 ? 'Excellent' : currentScore >= 700 ? 'Good' : currentScore >= 650 ? 'Fair' : 'Needs Improvement'

    const getCategoryIcon = (category) => {
        const icons = { 'Rent': Home, 'Food': Utensils, 'Fuel': Car, 'Transport': Car, 'Bills': Smartphone, 'Utilities': Smartphone, 'Shopping': ShoppingBag, 'Others': Wallet, 'Other': Wallet, 'Savings': Wallet }
        return icons[category] || Wallet
    }

    const getPeriodLabel = () => {
        switch (selectedPeriod) {
            case '1month': return 'Last Month'
            case '3months': return 'Last 3 Months'
            case '6months': return 'Last 6 Months'
            case '1year': return 'Last 12 Months'
            default: return 'Last 6 Months'
        }
    }

    if (loading) {
        return (
            <div className="insights-page loading-state">
                <Loader2 size={48} className="spin" />
                <p>Loading insights...</p>
            </div>
        )
    }

    return (
        <div className="insights-page">
            <div className="insights-hero">
                <div className="hero-left">
                    <h1>Financial Insights</h1>
                    <p>AI-powered analysis • {getPeriodLabel()}</p>
                </div>
                <div className="period-selector">
                    {['1month', '3months', '6months', '1year'].map(period => (
                        <button key={period} className={`period-btn ${selectedPeriod === period ? 'active' : ''}`} onClick={() => setSelectedPeriod(period)}>
                            {period === '1month' ? '1M' : period === '3months' ? '3M' : period === '6months' ? '6M' : '1Y'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="insights-stats">
                <div className="insight-stat card">
                    <div className="stat-icon positive"><ArrowUpRight size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Avg Monthly Income</span>
                        <span className="stat-value">₹{stats.avgIncome.toLocaleString()}</span>
                    </div>
                </div>
                <div className="insight-stat card">
                    <div className="stat-icon warning"><ArrowDownRight size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Avg Monthly Spending</span>
                        <span className="stat-value">₹{stats.avgExpenses.toLocaleString()}</span>
                    </div>
                </div>
                <div className="insight-stat card">
                    <div className="stat-icon success"><Percent size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Savings Rate</span>
                        <span className="stat-value">{stats.savingsRate}%</span>
                    </div>
                </div>
                <div className="insight-stat card">
                    <div className="stat-icon gold"><Shield size={20} /></div>
                    <div className="stat-content">
                        <span className="stat-label">Credit Score</span>
                        <span className="stat-value">{currentScore}</span>
                        <span className="stat-change positive">+{stats.scoreChange} pts ({getPeriodLabel().toLowerCase()})</span>
                    </div>
                </div>
            </div>

            {allTransactions.length === 0 ? (
                <div className="empty-state card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <Sparkles size={48} style={{ color: '#fbbf24', marginBottom: '1rem' }} />
                    <h3>No Transaction Data Yet</h3>
                    <p style={{ color: '#8b7aa8' }}>Load demo data from the Dashboard to see your insights</p>
                </div>
            ) : (
                <>
                    <div className="charts-row">
                        <div className="chart-card card">
                            <div className="chart-header">
                                <div className="chart-title"><BarChart3 size={20} /><h3>Income vs Expenses</h3></div>
                                <div className="chart-legend-inline">
                                    <span className="legend-dot income"></span> Income
                                    <span className="legend-dot expenses"></span> Expenses
                                    <span className="legend-dot savings"></span> Savings
                                </div>
                            </div>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={280}>
                                    <AreaChart data={filteredMonthlyData}>
                                        <defs>
                                            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                        <XAxis dataKey="month" stroke="#8b7aa8" fontSize={12} />
                                        <YAxis stroke="#8b7aa8" fontSize={12} tickFormatter={(v) => `₹${v / 1000}k`} />
                                        <Tooltip contentStyle={{ background: 'rgba(26, 11, 46, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                                        <Area type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
                                        <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#expenseGrad)" name="Expenses" />
                                        <Line type="monotone" dataKey="savings" stroke="#fbbf24" strokeWidth={2} dot={{ fill: '#fbbf24', r: 4 }} name="Savings" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="chart-card card">
                            <div className="chart-header">
                                <div className="chart-title"><Activity size={20} /><h3>Credit Score History</h3></div>
                                <span className="score-badge">{scoreRating}</span>
                            </div>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={280}>
                                    <LineChart data={filteredScoreHistory}>
                                        <defs>
                                            <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                        <XAxis dataKey="month" stroke="#8b7aa8" fontSize={12} />
                                        <YAxis domain={['dataMin - 30', 'dataMax + 30']} stroke="#8b7aa8" fontSize={12} />
                                        <Tooltip contentStyle={{ background: 'rgba(26, 11, 46, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                                        <Area type="monotone" dataKey="score" stroke="#fbbf24" strokeWidth={3} fill="url(#scoreGrad)" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    <div className="breakdown-row">
                        <div className="chart-card card spending-breakdown">
                            <div className="chart-header"><div className="chart-title"><PieChart size={20} /><h3>Spending by Category</h3></div></div>
                            <div className="breakdown-content">
                                <div className="pie-wrapper">
                                    <ResponsiveContainer width="100%" height={220}>
                                        <RechartsPie>
                                            <Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                                                {categoryBreakdown.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                                            </Pie>
                                        </RechartsPie>
                                    </ResponsiveContainer>
                                    <div className="pie-center">
                                        <span className="pie-total">₹{Math.round(stats.totalSpending / 1000)}K</span>
                                        <span className="pie-label">Total</span>
                                    </div>
                                </div>
                                <div className="category-list">
                                    {categoryBreakdown.map((cat, i) => {
                                        const IconComponent = cat.icon
                                        return (
                                            <div key={i} className={`category-item ${activeCategory === cat.name ? 'active' : ''}`} onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}>
                                                <div className="cat-icon" style={{ background: `${cat.color}20`, color: cat.color }}><IconComponent size={16} /></div>
                                                <div className="cat-info"><span className="cat-name">{cat.name}</span><span className="cat-amount">₹{cat.value.toLocaleString()}</span></div>
                                                <div className="cat-percent"><div className="percent-bar" style={{ width: `${cat.percent}%`, background: cat.color }}></div><span>{cat.percent}%</span></div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="chart-card card budget-tracker">
                            <div className="chart-header"><div className="chart-title"><Target size={20} /><h3>Budget vs Actual</h3></div></div>
                            <div className="budget-list">
                                {budgetComparison.map((item, i) => {
                                    const percent = item.budget > 0 ? Math.round((item.actual / item.budget) * 100) : 0
                                    const IconComponent = getCategoryIcon(item.category)
                                    return (
                                        <div key={i} className={`budget-item ${item.status}`}>
                                            <div className="budget-left"><IconComponent size={16} /><span className="budget-cat">{item.category}</span></div>
                                            <div className="budget-progress">
                                                <div className="progress-track"><div className={`progress-fill ${item.status}`} style={{ width: `${Math.min(percent, 100)}%` }}></div></div>
                                                <span className="budget-percent">{percent}%</span>
                                            </div>
                                            <div className="budget-amounts"><span className="actual">₹{item.actual.toLocaleString()}</span><span className="budget">/ ₹{item.budget.toLocaleString()}</span></div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="secondary-row">
                        <div className="chart-card card">
                            <div className="chart-header"><div className="chart-title"><Calendar size={20} /><h3>This Week's Spending</h3></div><span className="week-total">₹{weeklyTotal.toLocaleString()} spent</span></div>
                            <div className="chart-container" style={{ height: '200px' }}>
                                <ResponsiveContainer width="100%" height={200}>
                                    <BarChart data={weeklySpending}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                        <XAxis dataKey="day" stroke="#8b7aa8" fontSize={12} />
                                        <YAxis stroke="#8b7aa8" fontSize={12} tickFormatter={(v) => `₹${v}`} />
                                        <Tooltip contentStyle={{ background: 'rgba(26, 11, 46, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} formatter={(value) => [`₹${value.toLocaleString()}`, 'Spent']} />
                                        <Bar dataKey="amount" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="chart-card card top-merchants">
                            <div className="chart-header"><div className="chart-title"><CreditCard size={20} /><h3>Top Merchants ({getPeriodLabel()})</h3></div></div>
                            <div className="merchants-list">
                                {topMerchants.map((merchant, i) => (
                                    <div key={i} className={`merchant-item ${merchant.type}`}>
                                        <div className="merchant-rank">{i + 1}</div>
                                        <div className="merchant-info"><span className="merchant-name">{merchant.name}</span><span className="merchant-count">{merchant.count} transactions</span></div>
                                        <div className={`merchant-amount ${merchant.type}`}>{merchant.type === 'income' ? '+' : '-'}₹{merchant.amount.toLocaleString()}</div>
                                    </div>
                                ))}
                                {topMerchants.length === 0 && (
                                    <p style={{ color: '#8b7aa8', textAlign: 'center', padding: '1rem' }}>No merchant data for this period</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="health-section card">
                        <div className="chart-header">
                            <div className="chart-title"><Heart size={20} /><h3>Financial Health Score</h3></div>
                            <div className="health-overall"><span className="health-score">{healthScore}</span><span className="health-label">/ 100</span></div>
                        </div>
                        <div className="health-metrics">
                            {financialHealth.map((metric, i) => (
                                <div key={i} className="health-metric">
                                    <div className="metric-header"><span className="metric-name">{metric.name}</span><span className="metric-value" style={{ color: metric.fill }}>{metric.value}%</span></div>
                                    <div className="metric-bar"><div className="bar-fill" style={{ width: `${metric.value}%`, background: metric.fill }}></div></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            <div className="ai-insights">
                <div className="ai-header"><Sparkles size={24} /><div><h2>AI-Powered Insights</h2><p>Personalized recommendations for {getPeriodLabel().toLowerCase()}</p></div></div>
                <div className="insights-grid">
                    {insights.map((insight, i) => (
                        <div key={i} className={`insight-card card ${insight.type}`}>
                            <div className="insight-top"><div className="insight-icon">{insight.icon}</div><span className="insight-metric">{insight.metric}</span></div>
                            <h4>{insight.title}</h4>
                            <p>{insight.description}</p>
                            <div className="insight-footer"><span className="insight-action">{insight.action}</span><ChevronRight size={16} /></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Insights
