import { useState, useRef, useEffect } from 'react'
import {
    Phone,
    Mail,
    FileText,
    ChevronRight,
    ChevronDown,
    Send,
    Bot,
    User,
    HelpCircle,
    BookOpen,
    Video,
    ExternalLink,
    MessageCircle,
    Headphones,
    Clock,
    CheckCircle,
    Sparkles
} from 'lucide-react'
import './Support.css'

function Support() {
    const [chatMessages, setChatMessages] = useState([
        { type: 'bot', text: 'Hi! 👋 I\'m LensBot, your AI assistant. How can I help you today?', time: new Date() }
    ])
    const [inputMessage, setInputMessage] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [expandedFaq, setExpandedFaq] = useState(null)
    const messagesEndRef = useRef(null)

    const faqs = [
        { 
            question: 'How is my Credit Score calculated?', 
            answer: 'Your Credit Score is calculated based on your transaction history, payment patterns, income stability, and financial behavior. Regular on-time payments and consistent income help improve your score.',
            category: 'Score',
            icon: '📊'
        },
        { 
            question: 'How long does loan approval take?', 
            answer: 'Most loans are approved within 24-48 hours. Once approved, funds are typically disbursed within 1-2 business days directly to your linked bank account.',
            category: 'Loans',
            icon: '⏱️'
        },
        { 
            question: 'Is my data secure?', 
            answer: 'Yes! We use bank-grade 256-bit encryption to protect your data. Your information is never shared with third parties without your explicit consent.',
            category: 'Security',
            icon: '🔒'
        },
        { 
            question: 'How can I improve my Credit Score?', 
            answer: 'Pay your EMIs on time, maintain a healthy savings ratio, avoid multiple loan applications, and keep your profile information updated.',
            category: 'Score',
            icon: '📈'
        },
        { 
            question: 'What documents are required?', 
            answer: 'You\'ll need your Aadhaar card, PAN card, and last 3 months bank statements. Some loans may require additional income proof.',
            category: 'Documents',
            icon: '📄'
        },
    ]

    const quickActions = [
        { icon: <MessageCircle size={18} />, label: 'Check loan status', action: 'loan_status' },
        { icon: <HelpCircle size={18} />, label: 'Payment issues', action: 'payment' },
        { icon: <FileText size={18} />, label: 'Document help', action: 'documents' },
    ]

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [chatMessages])

    const handleSendMessage = (text = inputMessage) => {
        if (!text.trim()) return

        setChatMessages(prev => [...prev, { type: 'user', text: text, time: new Date() }])
        setInputMessage('')
        setIsTyping(true)

        setTimeout(() => {
            setIsTyping(false)
            let response = 'Thanks for your message! I\'m here to help. '
            
            if (text.toLowerCase().includes('loan')) {
                response = 'I can help you with loan-related queries! You can check your loan status in the Loans section, or I can connect you with our support team for specific questions.'
            } else if (text.toLowerCase().includes('score')) {
                response = 'Your Credit Score is updated daily based on your financial activity. Check the Insights page for detailed breakdown and tips to improve it!'
            } else if (text.toLowerCase().includes('payment')) {
                response = 'For payment issues, please ensure your linked bank account has sufficient balance. You can also try using UPI for instant payments.'
            } else {
                response += 'A support agent will review your query and get back to you within 24 hours. Is there anything specific I can help with?'
            }

            setChatMessages(prev => [...prev, { type: 'bot', text: response, time: new Date() }])
        }, 1500)
    }

    const handleQuickAction = (action) => {
        const messages = {
            loan_status: 'I want to check my loan status',
            payment: 'I\'m having payment issues',
            documents: 'I need help with documents'
        }
        handleSendMessage(messages[action])
    }

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    return (
        <div className="support-page">
            {/* Support Header */}
            <div className="support-header">
                <div className="support-header-content">
                    <div className="support-header-icon">
                        <Headphones size={28} />
                    </div>
                    <div className="support-header-text">
                        <h1>Help & Support</h1>
                        <p>We're here to help you 24/7</p>
                    </div>
                </div>
                <div className="support-stats">
                    <div className="support-stat">
                        <Clock size={16} />
                        <span>Avg. response: 2 mins</span>
                    </div>
                    <div className="support-stat">
                        <CheckCircle size={16} />
                        <span>98% satisfaction</span>
                    </div>
                </div>
            </div>

            <div className="support-grid">
                {/* Chat Section */}
                <div className="chat-section card">
                    <div className="chat-header">
                        <div className="chat-bot-info">
                            <div className="bot-avatar">
                                <Bot size={24} />
                                <span className="online-dot"></span>
                            </div>
                            <div>
                                <h3>LensBot <Sparkles size={14} className="ai-badge" /></h3>
                                <span className="bot-status">Online • Ready to help</span>
                            </div>
                        </div>
                    </div>

                    <div className="chat-messages">
                        {chatMessages.map((msg, i) => (
                            <div key={i} className={`message ${msg.type}`}>
                                <div className="message-avatar">
                                    {msg.type === 'bot' ? <Bot size={16} /> : <User size={16} />}
                                </div>
                                <div className="message-bubble">
                                    <p>{msg.text}</p>
                                    <span className="message-time">{formatTime(msg.time)}</span>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message bot">
                                <div className="message-avatar"><Bot size={16} /></div>
                                <div className="message-bubble typing">
                                    <div className="typing-dots">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Actions */}
                    <div className="quick-actions">
                        {quickActions.map((action, i) => (
                            <button key={i} className="quick-action-btn" onClick={() => handleQuickAction(action.action)}>
                                {action.icon}
                                <span>{action.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="chat-input-wrapper">
                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button className="send-btn" onClick={() => handleSendMessage()} disabled={!inputMessage.trim()}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="support-sidebar">
                    {/* FAQs */}
                    <div className="faq-section card">
                        <div className="section-title">
                            <HelpCircle size={20} />
                            <h3>Frequently Asked Questions</h3>
                        </div>
                        <div className="faq-list">
                            {faqs.map((faq, i) => (
                                <div 
                                    key={i} 
                                    className={`faq-item ${expandedFaq === i ? 'expanded' : ''}`}
                                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                                >
                                    <div className="faq-header">
                                        <span className="faq-icon">{faq.icon}</span>
                                        <span className="faq-question">{faq.question}</span>
                                        <ChevronDown size={16} className="faq-chevron" />
                                    </div>
                                    {expandedFaq === i && (
                                        <div className="faq-answer">
                                            <p>{faq.answer}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact Cards */}
                    <div className="contact-cards">
                        <a href="tel:1800-123-4567" className="contact-card phone">
                            <div className="contact-icon">
                                <Phone size={20} />
                            </div>
                            <div className="contact-info">
                                <span className="contact-label">Call Us (Toll Free)</span>
                                <span className="contact-value">1800-123-4567</span>
                            </div>
                            <ChevronRight size={18} />
                        </a>
                        <a href="mailto:support@creditlens.in" className="contact-card email">
                            <div className="contact-icon">
                                <Mail size={20} />
                            </div>
                            <div className="contact-info">
                                <span className="contact-label">Email Support</span>
                                <span className="contact-value">support@creditlens.in</span>
                            </div>
                            <ChevronRight size={18} />
                        </a>
                    </div>

                    {/* Resources */}
                    <div className="resources-section card">
                        <div className="section-title">
                            <BookOpen size={20} />
                            <h3>Help Resources</h3>
                        </div>
                        <div className="resources-grid">
                            <div className="resource-card">
                                <div className="resource-icon"><BookOpen size={20} /></div>
                                <span>User Guide</span>
                            </div>
                            <div className="resource-card">
                                <div className="resource-icon"><Video size={20} /></div>
                                <span>Tutorials</span>
                            </div>
                            <div className="resource-card">
                                <div className="resource-icon"><FileText size={20} /></div>
                                <span>Terms</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Support
