import { useState, useEffect, useRef } from 'react'
import {
    CreditCard,
    Clock,
    CheckCircle,
    AlertCircle,
    TrendingUp,
    Calendar,
    ArrowRight,
    Loader2,
    Shield,
    Percent,
    Wallet,
    HelpCircle,
    Calculator,
    X,
    FileText,
    Upload,
    Eye,
    DollarSign,
    History,
    ChevronDown,
    Sparkles
} from 'lucide-react'
import { loansAPI } from '../services/api'
import './Loans.css'

function Loans() {
    const [activeTab, setActiveTab] = useState('offers')
    const [offers, setOffers] = useState([])
    const [myLoans, setMyLoans] = useState([])
    const [loading, setLoading] = useState(true)
    const [applying, setApplying] = useState(null)
    const [expandedLoan, setExpandedLoan] = useState(null)
    const [showPrepayModal, setShowPrepayModal] = useState(null)
    const [toast, setToast] = useState(null)
    
    // Section refs for scrolling
    const calculatorRef = useRef(null)
    const comparisonRef = useRef(null)
    
    // EMI Calculator state
    const [calcAmount, setCalcAmount] = useState(100000)
    const [calcRate, setCalcRate] = useState(12)
    const [calcTenure, setCalcTenure] = useState(12)
    
    // Comparison state
    const [compareOffers, setCompareOffers] = useState([])

    useEffect(() => {
        fetchLoansData()
    }, [])

    const fetchLoansData = async () => {
        setLoading(true)
        try {
            const [offersData, loansData] = await Promise.all([
                loansAPI.getOffers(),
                loansAPI.getMyLoans()
            ])
            setOffers(offersData.offers || [])
            setMyLoans(loansData.loans || [])
        } catch (error) {
            console.error('Failed to fetch loans:', error)
        }
        setLoading(false)
    }

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
        setTimeout(() => setToast(null), 3000)
    }

    const handleApply = async (offer) => {
        setApplying(offer.id)
        try {
            await loansAPI.apply(offer.id, offer.amount, offer.tenure, 'Personal')
            showToast('Loan application submitted successfully!')
            fetchLoansData()
        } catch (error) {
            showToast('Failed: ' + error.message, 'error')
        }
        setApplying(null)
    }

    // Scroll to section
    const scrollToCalculator = () => {
        calculatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    
    const scrollToComparison = () => {
        comparisonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    // EMI Calculator
    const calculateEMI = () => {
        const principal = calcAmount
        const rate = calcRate / 12 / 100
        const time = calcTenure
        if (rate === 0) return Math.round(principal / time)
        const emi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1)
        return Math.round(emi)
    }

    const totalPayment = calculateEMI() * calcTenure
    const totalInterest = totalPayment - calcAmount

    // Toggle comparison
    const toggleCompare = (offer) => {
        if (compareOffers.find(o => o.id === offer.id)) {
            setCompareOffers(compareOffers.filter(o => o.id !== offer.id))
        } else if (compareOffers.length < 3) {
            setCompareOffers([...compareOffers, offer])
        }
    }

    // Mock payment history
    const getPaymentHistory = () => [
        { date: 'Dec 01, 2024', amount: 8500, status: 'Paid', method: 'Auto-debit' },
        { date: 'Nov 01, 2024', amount: 8500, status: 'Paid', method: 'UPI' },
        { date: 'Oct 01, 2024', amount: 8500, status: 'Paid', method: 'Auto-debit' }
    ]

    if (loading) {
        return (
            <div className="loans-page loading-state">
                <Loader2 size={48} className="spin" />
                <p>Loading loan offers...</p>
            </div>
        )
    }

    return (
        <div className="loans-page">
            {/* Hero Stats */}
            <div className="loans-hero">
                <div className="hero-content">
                    <h1>Your Loan Dashboard</h1>
                    <p>Manage your loans and explore new offers</p>
                </div>
                <div className="hero-stats">
                    <div className="hero-stat">
                        <Wallet size={20} />
                        <div>
                            <span className="hero-stat-value">₹{myLoans.reduce((sum, l) => sum + (l.amount || 0), 0).toLocaleString()}</span>
                            <span className="hero-stat-label">Total Borrowed</span>
                        </div>
                    </div>
                    <div className="hero-stat">
                        <CreditCard size={20} />
                        <div>
                            <span className="hero-stat-value">{myLoans.length}</span>
                            <span className="hero-stat-label">Active Loans</span>
                        </div>
                    </div>
                    <div className="hero-stat">
                        <Sparkles size={20} />
                        <div>
                            <span className="hero-stat-value">{offers.length}</span>
                            <span className="hero-stat-label">Offers Available</span>
                        </div>
                    </div>
                    <div className="hero-stat">
                        <CheckCircle size={20} />
                        <div>
                            <span className="hero-stat-value">100%</span>
                            <span className="hero-stat-label">On-time Payments</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-bar">
                <button className="quick-action" onClick={scrollToCalculator}>
                    <Calculator size={18} />
                    <span>EMI Calculator</span>
                </button>
                <button className="quick-action" onClick={scrollToComparison} disabled={compareOffers.length < 2}>
                    <Eye size={18} />
                    <span>Compare Loans {compareOffers.length > 0 && `(${compareOffers.length})`}</span>
                </button>
            </div>

            {/* Tab Navigation */}
            <div className="loans-tabs-container">
                <div className="loans-tabs">
                    <button className={`tab-btn ${activeTab === 'offers' ? 'active' : ''}`} onClick={() => setActiveTab('offers')}>
                        <CreditCard size={18} /> Loan Offers
                        <span className="tab-count">{offers.length}</span>
                    </button>
                    <button className={`tab-btn ${activeTab === 'myloans' ? 'active' : ''}`} onClick={() => setActiveTab('myloans')}>
                        <Clock size={18} /> My Loans
                        <span className="tab-count">{myLoans.length}</span>
                    </button>
                </div>
            </div>

            {/* Offers Tab */}
            {activeTab === 'offers' && (
                <div className="offers-section">
                    {offers.length === 0 ? (
                        <div className="empty-state">
                            <AlertCircle size={48} />
                            <h3>No Offers Available</h3>
                            <p>Improve your Credit Score to unlock loan offers</p>
                        </div>
                    ) : (
                        <div className="offers-grid">
                            {offers.map((offer) => (
                                <div key={offer.id} className={`offer-card ${compareOffers.find(o => o.id === offer.id) ? 'selected' : ''}`}>
                                    {offer.highlight && <span className="offer-badge">{offer.highlight}</span>}
                                    
                                    <div className="offer-header">
                                        <span className="offer-type">{offer.type}</span>
                                        <label className="compare-toggle">
                                            <input type="checkbox" checked={!!compareOffers.find(o => o.id === offer.id)} onChange={() => toggleCompare(offer)} />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>
                                    
                                    <div className="offer-amount">₹{offer.amount?.toLocaleString()}</div>
                                    <p className="offer-subtitle">Maximum loan amount</p>

                                    <div className="offer-metrics">
                                        <div className="metric">
                                            <Percent size={16} />
                                            <div>
                                                <span className="metric-value">{offer.interest}%</span>
                                                <span className="metric-label">Interest p.a.</span>
                                            </div>
                                        </div>
                                        <div className="metric">
                                            <Calendar size={16} />
                                            <div>
                                                <span className="metric-value">{offer.tenure}</span>
                                                <span className="metric-label">Tenure</span>
                                            </div>
                                        </div>
                                        <div className="metric">
                                            <Wallet size={16} />
                                            <div>
                                                <span className="metric-value">₹{offer.emi?.toLocaleString()}</span>
                                                <span className="metric-label">EMI/month</span>
                                            </div>
                                        </div>
                                    </div>

                                    {offer.features && (
                                        <div className="offer-features">
                                            {offer.features.slice(0, 2).map((feature, i) => (
                                                <div key={i} className="feature-tag">
                                                    <CheckCircle size={12} /> {feature}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <button className="apply-btn" onClick={() => handleApply(offer)} disabled={applying === offer.id}>
                                        {applying === offer.id ? <Loader2 size={18} className="spin" /> : <>Apply Now <ArrowRight size={18} /></>}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* My Loans Tab */}
            {activeTab === 'myloans' && (
                <div className="myloans-section">
                    {myLoans.length === 0 ? (
                        <div className="empty-state">
                            <CreditCard size={48} />
                            <h3>No Active Loans</h3>
                            <p>Apply for a loan to see it here</p>
                            <button className="btn-primary" onClick={() => setActiveTab('offers')}>
                                Browse Offers <ArrowRight size={16} />
                            </button>
                        </div>
                    ) : (
                        <div className="myloans-list">
                            {myLoans.map((loan) => (
                                <div key={loan.id} className={`myloan-card ${expandedLoan === loan.id ? 'expanded' : ''}`}>
                                    <div className="loan-main" onClick={() => setExpandedLoan(expandedLoan === loan.id ? null : loan.id)}>
                                        <div className="loan-left">
                                            <div className="loan-icon">
                                                <CreditCard size={24} />
                                            </div>
                                            <div className="loan-info">
                                                <h4>{loan.offerId?.replace(/^\w/, c => c.toUpperCase())} Loan</h4>
                                                <span className={`status-badge ${loan.status}`}>
                                                    {loan.status === 'pending' ? <Clock size={12} /> : <CheckCircle size={12} />}
                                                    {loan.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="loan-right">
                                            <span className="loan-amount">₹{loan.amount?.toLocaleString()}</span>
                                            <ChevronDown size={20} className={`expand-icon ${expandedLoan === loan.id ? 'rotated' : ''}`} />
                                        </div>
                                    </div>

                                    {expandedLoan === loan.id && (
                                        <div className="loan-details">
                                            <div className="loan-progress">
                                                <div className="progress-info">
                                                    <span>Repayment Progress</span>
                                                    <span>3 of 12 EMIs paid</span>
                                                </div>
                                                <div className="progress-track">
                                                    <div className="progress-fill" style={{ width: '25%' }}></div>
                                                </div>
                                            </div>

                                            <div className="loan-stats">
                                                <div className="loan-stat">
                                                    <span className="stat-label">Applied On</span>
                                                    <span className="stat-value">{new Date(loan.appliedAt).toLocaleDateString()}</span>
                                                </div>
                                                <div className="loan-stat">
                                                    <span className="stat-label">Interest Rate</span>
                                                    <span className="stat-value">{loan.interest}% p.a.</span>
                                                </div>
                                                <div className="loan-stat">
                                                    <span className="stat-label">Monthly EMI</span>
                                                    <span className="stat-value">₹{loan.emi?.toLocaleString()}</span>
                                                </div>
                                                <div className="loan-stat">
                                                    <span className="stat-label">Remaining</span>
                                                    <span className="stat-value">₹{(loan.amount * 0.75)?.toLocaleString()}</span>
                                                </div>
                                            </div>

                                            <div className="payment-history-section">
                                                <h5><History size={16} /> Payment History</h5>
                                                <div className="payment-list">
                                                    {getPaymentHistory().map((p, i) => (
                                                        <div key={i} className="payment-item">
                                                            <div className="payment-date">{p.date}</div>
                                                            <div className="payment-method">{p.method}</div>
                                                            <div className="payment-amount">₹{p.amount.toLocaleString()}</div>
                                                            <div className="payment-status">{p.status}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="loan-actions">
                                                <button className="action-btn secondary" onClick={() => setShowPrepayModal(loan)}>
                                                    <DollarSign size={16} /> Prepay Loan
                                                </button>
                                                <button className="action-btn primary">
                                                    Pay EMI <ArrowRight size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* EMI Calculator Section */}
            <div className="calculator-section" ref={calculatorRef}>
                <div className="section-header">
                    <Calculator size={24} />
                    <div>
                        <h2>EMI Calculator</h2>
                        <p>Plan your loan with our easy calculator</p>
                    </div>
                </div>
                <div className="calculator-content">
                    <div className="calculator-inputs">
                        <div className="calc-input-group">
                            <label>
                                <span>Loan Amount</span>
                                <span className="input-value">₹{calcAmount.toLocaleString()}</span>
                            </label>
                            <input type="range" min="10000" max="1000000" step="10000" value={calcAmount} onChange={e => setCalcAmount(Number(e.target.value))} />
                            <div className="range-labels"><span>₹10K</span><span>₹10L</span></div>
                        </div>
                        <div className="calc-input-group">
                            <label>
                                <span>Interest Rate</span>
                                <span className="input-value">{calcRate}% p.a.</span>
                            </label>
                            <input type="range" min="8" max="24" step="0.5" value={calcRate} onChange={e => setCalcRate(Number(e.target.value))} />
                            <div className="range-labels"><span>8%</span><span>24%</span></div>
                        </div>
                        <div className="calc-input-group">
                            <label>
                                <span>Loan Tenure</span>
                                <span className="input-value">{calcTenure} months</span>
                            </label>
                            <input type="range" min="3" max="60" step="1" value={calcTenure} onChange={e => setCalcTenure(Number(e.target.value))} />
                            <div className="range-labels"><span>3 mo</span><span>60 mo</span></div>
                        </div>
                    </div>
                    <div className="calculator-results">
                        <div className="result-card main">
                            <span className="result-label">Monthly EMI</span>
                            <span className="result-value">₹{calculateEMI().toLocaleString()}</span>
                        </div>
                        <div className="result-card">
                            <span className="result-label">Principal Amount</span>
                            <span className="result-value">₹{calcAmount.toLocaleString()}</span>
                        </div>
                        <div className="result-card">
                            <span className="result-label">Total Interest</span>
                            <span className="result-value">₹{totalInterest.toLocaleString()}</span>
                        </div>
                        <div className="result-card">
                            <span className="result-label">Total Payment</span>
                            <span className="result-value">₹{totalPayment.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Comparison Section */}
            {compareOffers.length >= 2 && (
                <div className="comparison-section" ref={comparisonRef}>
                    <div className="section-header">
                        <Eye size={24} />
                        <div>
                            <h2>Compare Loans</h2>
                            <p>Side-by-side comparison of selected offers</p>
                        </div>
                        <button className="clear-btn" onClick={() => setCompareOffers([])}>Clear All</button>
                    </div>
                    <div className="comparison-grid">
                        {compareOffers.map(offer => (
                            <div key={offer.id} className="compare-card">
                                <button className="remove-btn" onClick={() => toggleCompare(offer)}><X size={16} /></button>
                                <h4>{offer.type}</h4>
                                <div className="compare-amount">₹{offer.amount?.toLocaleString()}</div>
                                <div className="compare-details">
                                    <div className="compare-row"><span>Interest</span><strong>{offer.interest}% p.a.</strong></div>
                                    <div className="compare-row"><span>Tenure</span><strong>{offer.tenure}</strong></div>
                                    <div className="compare-row"><span>EMI</span><strong>₹{offer.emi?.toLocaleString()}/mo</strong></div>
                                    <div className="compare-row"><span>Total Payment</span><strong>₹{(offer.emi * parseInt(offer.tenure))?.toLocaleString()}</strong></div>
                                </div>
                                <button className="apply-btn small" onClick={() => handleApply(offer)}>Apply Now</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* FAQ Section */}
            <div className="faq-section">
                <div className="section-header">
                    <HelpCircle size={24} />
                    <div>
                        <h2>Frequently Asked Questions</h2>
                        <p>Everything you need to know about loans</p>
                    </div>
                </div>
                <div className="faq-grid">
                    <div className="faq-card">
                        <h4>How is eligibility determined?</h4>
                        <p>Based on your Credit Score, income patterns, and repayment history.</p>
                    </div>
                    <div className="faq-card">
                        <h4>How long does approval take?</h4>
                        <p>Most loans are approved within 24-48 hours after application.</p>
                    </div>
                    <div className="faq-card">
                        <h4>Can I prepay my loan?</h4>
                        <p>Yes, you can prepay without any additional charges.</p>
                    </div>
                    <div className="faq-card">
                        <h4>What documents are required?</h4>
                        <p>Just your Aadhaar, PAN, and bank statement for quick verification.</p>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {toast && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
                    <span>{toast.message}</span>
                    <button className="toast-close" onClick={() => setToast(null)}><X size={14} /></button>
                </div>
            )}

            {/* Prepay Modal */}
            {showPrepayModal && (
                <div className="modal-overlay" onClick={() => setShowPrepayModal(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3><DollarSign size={20} /> Prepay Loan</h3>
                            <button className="close-btn" onClick={() => setShowPrepayModal(null)}><X size={20} /></button>
                        </div>
                        <div className="modal-body">
                            <div className="prepay-summary">
                                <div className="prepay-row"><span>Outstanding Amount</span><strong>₹{(showPrepayModal.amount * 0.75)?.toLocaleString()}</strong></div>
                                <div className="prepay-row"><span>Prepayment Charges</span><strong className="free">₹0 (Free!)</strong></div>
                            </div>
                            <div className="prepay-actions">
                                <button className="prepay-btn" onClick={() => { showToast('Partial prepayment initiated!'); setShowPrepayModal(null); }}>
                                    Partial Prepayment
                                </button>
                                <button className="prepay-btn full" onClick={() => { showToast('Full closure initiated!'); setShowPrepayModal(null); }}>
                                    Close Loan Fully
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Loans
