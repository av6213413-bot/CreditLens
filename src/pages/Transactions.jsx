import { useState, useEffect } from 'react'
import {
    Search,
    Filter,
    ArrowUpRight,
    ArrowDownRight,
    Download,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Upload
} from 'lucide-react'
import { transactionsAPI } from '../services/api'
import './Transactions.css'

function Transactions() {
    const [transactions, setTransactions] = useState([])
    const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, count: 0 })
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [filter, setFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    useEffect(() => {
        fetchTransactions()
    }, [])

    const fetchTransactions = async () => {
        setLoading(true)
        try {
            const data = await transactionsAPI.getAll({ limit: 500 })
            setTransactions(data.transactions || [])
            setSummary(data.summary || { totalIncome: 0, totalExpense: 0, count: 0 })
        } catch (error) {
            console.error('Failed to fetch transactions:', error)
        }
        setLoading(false)
    }

    const loadDemoData = async () => {
        try {
            await transactionsAPI.loadDemo()
            fetchTransactions()
        } catch (error) {
            console.error('Failed to load demo:', error)
        }
    }

    // Export transactions to CSV
    const exportToCSV = () => {
        if (filteredTransactions.length === 0) return

        const headers = ['Date', 'Description', 'Category', 'Type', 'Amount']
        const csvData = filteredTransactions.map(tx => [
            tx.date,
            `"${tx.description?.replace(/"/g, '""') || ''}"`,
            tx.category || 'Other',
            tx.type === 'credit' ? 'Income' : 'Expense',
            tx.amount
        ])

        const csvContent = [
            headers.join(','),
            ...csvData.map(row => row.join(','))
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        const url = URL.createObjectURL(blob)
        link.setAttribute('href', url)
        link.setAttribute('download', `transactions_${new Date().toISOString().split('T')[0]}.csv`)
        link.style.visibility = 'hidden'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    // Filter transactions
    const filteredTransactions = transactions.filter(tx => {
        const matchesSearch = tx.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tx.category?.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesFilter = filter === 'all' || tx.type === filter
        return matchesSearch && matchesFilter
    })

    // Pagination
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage)

    if (loading) {
        return (
            <div className="transactions-page loading-state">
                <Loader2 size={48} className="spin" />
                <p>Loading transactions...</p>
            </div>
        )
    }

    return (
        <div className="transactions-page">
            {/* Summary Cards */}
            <div className="transactions-summary">
                <div className="summary-card income">
                    <div className="summary-icon">
                        <ArrowDownRight size={24} />
                    </div>
                    <div className="summary-info">
                        <span className="summary-label">Total Income</span>
                        <span className="summary-value">₹{summary.totalIncome?.toLocaleString() || 0}</span>
                    </div>
                </div>
                <div className="summary-card expense">
                    <div className="summary-icon">
                        <ArrowUpRight size={24} />
                    </div>
                    <div className="summary-info">
                        <span className="summary-label">Total Expenses</span>
                        <span className="summary-value">₹{summary.totalExpense?.toLocaleString() || 0}</span>
                    </div>
                </div>
                <div className="summary-card total">
                    <div className="summary-info">
                        <span className="summary-label">Net Savings</span>
                        <span className={`summary-value ${(summary.totalIncome - summary.totalExpense) >= 0 ? 'positive' : 'negative'}`}>
                            ₹{((summary.totalIncome || 0) - (summary.totalExpense || 0)).toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Empty State */}
            {transactions.length === 0 && (
                <div className="empty-state card">
                    <Upload size={48} />
                    <h3>No Transactions Yet</h3>
                    <p>Upload your UPI statement or load demo data to get started</p>
                    <button className="btn btn-primary" onClick={loadDemoData}>
                        Load Demo Data
                    </button>
                </div>
            )}

            {transactions.length > 0 && (
                <>
                    {/* Filters */}
                    <div className="transactions-filters card">
                        <div className="search-box">
                            <Search size={18} />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="filter-tabs">
                            <button
                                className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                All ({transactions.length})
                            </button>
                            <button
                                className={`filter-tab ${filter === 'credit' ? 'active' : ''}`}
                                onClick={() => setFilter('credit')}
                            >
                                Income ({transactions.filter(t => t.type === 'credit').length})
                            </button>
                            <button
                                className={`filter-tab ${filter === 'debit' ? 'active' : ''}`}
                                onClick={() => setFilter('debit')}
                            >
                                Expenses ({transactions.filter(t => t.type === 'debit').length})
                            </button>
                        </div>
                        <button className="btn btn-secondary export-btn" onClick={exportToCSV}>
                            <Download size={16} /> Export
                        </button>
                    </div>

                    {/* Transactions Table */}
                    <div className="transactions-table card">
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedTransactions.map((tx) => (
                                    <tr key={tx.id}>
                                        <td className="tx-date">{tx.date}</td>
                                        <td className="tx-desc">
                                            <div className={`tx-icon ${tx.type}`}>
                                                {tx.type === 'credit' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                                            </div>
                                            {tx.description}
                                        </td>
                                        <td>
                                            <span className="category-badge">{tx.category || 'Other'}</span>
                                        </td>
                                        <td className={`tx-amount ${tx.type}`}>
                                            {tx.type === 'credit' ? '+' : '-'}₹{tx.amount?.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="pagination">
                            <button
                                className="page-btn"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <span className="page-info">
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                className="page-btn"
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default Transactions
