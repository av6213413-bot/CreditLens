import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Shield,
    TrendingUp,
    Zap,
    CreditCard,
    ArrowRight,
    CheckCircle,
    Smartphone,
    BarChart3,
    Clock,
    Sparkles,
    Crown,
    Star,
    Quote,
    ChevronDown,
    ChevronUp,
    X,
    Check,
    Users,
    BadgeCheck,
    Award
} from 'lucide-react'
import './Landing.css'

function Landing() {
    const [openFaq, setOpenFaq] = useState(null)

    const features = [
        {
            icon: <Smartphone size={32} />,
            title: "UPI-Based Analysis",
            description: "Simply upload your UPI transaction history. No pay slips, no paperwork."
        },
        {
            icon: <BarChart3 size={32} />,
            title: "AI-Powered Scoring",
            description: "Our algorithm analyzes your income patterns to generate a credit score."
        },
        {
            icon: <Clock size={32} />,
            title: "Instant Results",
            description: "Get your Credit Score and loan eligibility within minutes."
        },
        {
            icon: <CreditCard size={32} />,
            title: "Personalized Offers",
            description: "Receive loan offers tailored to your actual earning capacity."
        }
    ]

    const stats = [
        { value: "₹50K-5L", label: "Loan Range" },
        { value: "10-18%", label: "Interest Rates" },
        { value: "5 Min", label: "Score Generation" },
        { value: "0", label: "Paperwork" }
    ]

    const benefits = [
        "No formal employment proof required",
        "Works with irregular income patterns",
        "Lower interest rates based on credit score",
        "Emergency loans within 24 hours"
    ]

    const testimonials = [
        {
            name: "Ramesh Kumar",
            role: "Swiggy Delivery Partner",
            location: "Bangalore",
            image: "RK",
            score: 720,
            quote: "Banks always rejected me because I don't have pay slips. CreditLens analyzed my UPI history and I got ₹50,000 loan approved in just 2 hours!",
            rating: 5
        },
        {
            name: "Priya Sharma",
            role: "Freelance Designer",
            location: "Mumbai",
            image: "PS",
            score: 780,
            quote: "As a freelancer, my income varies month to month. CreditLens understood my patterns and approved me for ₹1.5 lakh. Game changer!",
            rating: 5
        },
        {
            name: "Mohammed Irfan",
            role: "Uber Driver",
            location: "Delhi",
            image: "MI",
            score: 695,
            quote: "Needed money urgently for my daughter's school fees. Got ₹30,000 within 24 hours. The process was so simple!",
            rating: 5
        }
    ]

    const comparison = [
        { feature: "Documents Required", us: "Just UPI Statement", banks: "Pay slips, ITR, Bank Statements" },
        { feature: "Processing Time", us: "5 Minutes", banks: "7-15 Days" },
        { feature: "Approval Rate (Gig Workers)", us: "85%", banks: "< 10%" },
        { feature: "Credit Score Needed", us: "Not Required", banks: "750+ CIBIL" },
        { feature: "Minimum Income Proof", us: "UPI Transactions", banks: "Formal Employment" },
        { feature: "Interest Rates", us: "10-18%", banks: "12-24%" }
    ]

    const faqs = [
        {
            question: "How does CreditLens work?",
            answer: "CreditLens analyzes your UPI transaction history using AI to understand your income patterns, spending habits, and financial behavior. Based on this analysis, we generate a Credit Score (300-900) that lenders use to approve loans."
        },
        {
            question: "Is my data safe?",
            answer: "Absolutely! We use 256-bit bank-grade encryption. Your data is never shared with third parties without your consent. We are RBI compliant and follow all data protection regulations."
        },
        {
            question: "What documents do I need?",
            answer: "Just your UPI transaction statement! You can export this from GPay, PhonePe, or Paytm. No pay slips, no ITR, no bank statements needed."
        },
        {
            question: "How long does approval take?",
            answer: "Your Credit Score is generated in 5 minutes. Once you apply for a loan, most applications are approved within 2-24 hours depending on the amount."
        },
        {
            question: "What if I have a low Credit Score?",
            answer: "Don't worry! We provide personalized tips to improve your score. Factors like consistent income, timely bill payments, and maintaining savings can boost your score significantly."
        },
        {
            question: "Who can use CreditLens?",
            answer: "Anyone with 6+ months of UPI transaction history! This includes delivery partners, ride-share drivers, freelancers, small business owners, and self-employed professionals."
        }
    ]

    const successNumbers = [
        { value: "50,000+", label: "Gig Workers Served" },
        { value: "₹25 Cr+", label: "Loans Disbursed" },
        { value: "4.8/5", label: "User Rating" },
        { value: "92%", label: "Approval Rate" }
    ]

    const partners = [
        "Swiggy", "Zomato", "Uber", "Ola", "Dunzo", "Urban Company"
    ]

    // Generate particles
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 4}s`
    }))

    return (
        <div className="landing">
            {/* Liquid Background */}
            <div className="liquid-bg">
                <div className="liquid-blob liquid-blob-1"></div>
                <div className="liquid-blob liquid-blob-2"></div>
                <div className="liquid-blob liquid-blob-3"></div>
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

            {/* Grid Pattern */}
            <div className="bg-grid"></div>

            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <div className="badge badge-gold animate-fade-in">
                            <Sparkles size={14} /> Trusted by 50,000+ Gig Workers
                        </div>
                        <h1 className="animate-fade-in-up stagger-1">
                            Get Loans <span className="text-gradient">Without Pay Slips</span>
                        </h1>
                        <p className="hero-subtitle animate-fade-in-up stagger-2">
                            AI-powered credit assessment for delivery partners, ride-share drivers,
                            and freelancers. Your UPI history is your new resume.
                        </p>
                        <div className="hero-cta animate-fade-in-up stagger-3">
                            <Link to="/signup" className="btn btn-primary btn-lg">
                                Check Your Score <ArrowRight size={20} />
                            </Link>
                            <Link to="/upload" className="btn btn-secondary btn-lg">
                                <Star size={18} /> Try Demo
                            </Link>
                        </div>
                        <div className="hero-benefits animate-fade-in-up stagger-4">
                            {benefits.slice(0, 2).map((benefit, i) => (
                                <div key={i} className="hero-benefit">
                                    <CheckCircle size={16} className="benefit-icon" />
                                    <span>{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hero-visual animate-fade-in-up stagger-5">
                        <div className="score-preview card-float animate-glow">
                            <div className="score-preview-header">
                                <Shield size={24} />
                                <span>Credit Score</span>
                            </div>
                            <div className="score-preview-value">
                                <span className="score-number">742</span>
                                <span className="score-label">Excellent</span>
                            </div>
                            <div className="score-preview-bar">
                                <div className="score-preview-fill" style={{ width: '85%' }}></div>
                            </div>
                            <div className="score-preview-eligible">
                                <TrendingUp size={16} />
                                Eligible for ₹2,50,000
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Success Numbers */}
            <section className="success-numbers">
                <div className="container">
                    <div className="numbers-grid">
                        {successNumbers.map((item, i) => (
                            <div key={i} className="number-item">
                                <div className="number-value">{item.value}</div>
                                <div className="number-label">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, i) => (
                            <div key={i} className="stat-item">
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features">
                <div className="container">
                    <div className="section-header">
                        <h2>Why <span className="text-gradient">Gig Workers</span> Choose Us</h2>
                        <p>Traditional banks say no. We say yes to your hustle.</p>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, i) => (
                            <div key={i} className="feature-card card">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison Section */}
            <section className="comparison-section">
                <div className="container">
                    <div className="section-header">
                        <h2><span className="text-gradient">CreditLens</span> vs Traditional Banks</h2>
                        <p>See why gig workers prefer us over traditional lenders</p>
                    </div>
                    <div className="comparison-table card">
                        <div className="comparison-header">
                            <div className="comparison-col">Feature</div>
                            <div className="comparison-col us">
                                <Crown size={16} /> CreditLens
                            </div>
                            <div className="comparison-col banks">Traditional Banks</div>
                        </div>
                        {comparison.map((row, i) => (
                            <div key={i} className="comparison-row">
                                <div className="comparison-col feature">{row.feature}</div>
                                <div className="comparison-col us">
                                    <Check size={16} className="check-icon" />
                                    {row.us}
                                </div>
                                <div className="comparison-col banks">
                                    <X size={16} className="x-icon" />
                                    {row.banks}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="how-it-works">
                <div className="container">
                    <div className="section-header">
                        <h2>Get Your Loan in <span className="text-gold">3 Simple Steps</span></h2>
                        <p>No paperwork, no waiting in lines.</p>
                    </div>
                    <div className="steps-grid">
                        <div className="step-card card">
                            <div className="step-number">1</div>
                            <h3>Upload UPI Statement</h3>
                            <p>Export your transaction history from any UPI app (GPay, PhonePe, Paytm)</p>
                        </div>
                        <div className="step-connector">
                            <ArrowRight size={24} />
                        </div>
                        <div className="step-card card">
                            <div className="step-number">2</div>
                            <h3>AI Analyzes Patterns</h3>
                            <p>Our algorithm evaluates income consistency, spending habits, and financial health</p>
                        </div>
                        <div className="step-connector">
                            <ArrowRight size={24} />
                        </div>
                        <div className="step-card card">
                            <div className="step-number">3</div>
                            <h3>Get Your Offers</h3>
                            <p>Receive personalized loan offers based on your Credit Score within minutes</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="testimonials-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Real Stories from <span className="text-gradient">Real Workers</span></h2>
                        <p>Hear from gig workers who've transformed their financial lives</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, i) => (
                            <div key={i} className="testimonial-card card">
                                <div className="testimonial-quote">
                                    <Quote size={24} />
                                </div>
                                <p className="testimonial-text">{testimonial.quote}</p>
                                <div className="testimonial-rating">
                                    {[...Array(testimonial.rating)].map((_, j) => (
                                        <Star key={j} size={16} fill="#fbbf24" color="#fbbf24" />
                                    ))}
                                </div>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{testimonial.image}</div>
                                    <div className="author-info">
                                        <div className="author-name">{testimonial.name}</div>
                                        <div className="author-role">{testimonial.role}, {testimonial.location}</div>
                                    </div>
                                    <div className="author-score">
                                        <span className="score-badge">{testimonial.score}</span>
                                        <span className="score-text">Credit Score</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners Section */}
            <section className="partners-section">
                <div className="container">
                    <p className="partners-title">Trusted by workers from leading platforms</p>
                    <div className="partners-grid">
                        {partners.map((partner, i) => (
                            <div key={i} className="partner-logo">
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="faq-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Frequently Asked <span className="text-gold">Questions</span></h2>
                        <p>Everything you need to know about CreditLens</p>
                    </div>
                    <div className="faq-list">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className={`faq-item card ${openFaq === i ? 'open' : ''}`}
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            >
                                <div className="faq-question">
                                    <span>{faq.question}</span>
                                    {openFaq === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>
                                {openFaq === i && (
                                    <div className="faq-answer">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="trust-section">
                <div className="container">
                    <div className="trust-grid">
                        <div className="trust-item">
                            <Shield size={32} />
                            <div>
                                <h4>Bank-Grade Security</h4>
                                <p>256-bit encryption</p>
                            </div>
                        </div>
                        <div className="trust-item">
                            <BadgeCheck size={32} />
                            <div>
                                <h4>RBI Compliant</h4>
                                <p>Fully regulated</p>
                            </div>
                        </div>
                        <div className="trust-item">
                            <Users size={32} />
                            <div>
                                <h4>50,000+ Users</h4>
                                <p>And growing daily</p>
                            </div>
                        </div>
                        <div className="trust-item">
                            <Award size={32} />
                            <div>
                                <h4>Award Winning</h4>
                                <p>Best Fintech 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card card">
                        <div className="cta-glow"></div>
                        <h2>Ready to Unlock Your Credit Potential?</h2>
                        <p>Join 50,000+ gig workers who've already accessed credit without traditional paperwork.</p>
                        <Link to="/signup" className="btn btn-gold btn-lg">
                            Get Started Now <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-logo">
                            <div className="logo-icon">
                                <Crown size={16} />
                            </div>
                            <span>CreditLens</span>
                        </div>
                        <p className="footer-tagline">Democratizing credit for the gig economy.</p>
                        <p className="footer-copyright">© 2024 CreditLens. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Landing
