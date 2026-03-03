import { Link, useNavigate } from 'react-router-dom'
import { Home, ArrowLeft, Search } from 'lucide-react'

function NotFound() {
    const navigate = useNavigate()

    return (
        <div className="not-found-page">
            <div className="liquid-bg">
                <div className="liquid-blob liquid-blob-1"></div>
                <div className="liquid-blob liquid-blob-2"></div>
            </div>

            <div className="not-found-content">
                <div className="not-found-icon">
                    <Search size={48} />
                </div>
                <h1 className="not-found-code">404</h1>
                <h2 className="not-found-title">Page Not Found</h2>
                <p className="not-found-desc">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <div className="not-found-actions">
                    <Link to="/" className="btn btn-primary">
                        <Home size={18} /> Go Home
                    </Link>
                    <button onClick={() => navigate(-1)} className="btn btn-secondary">
                        <ArrowLeft size={18} /> Go Back
                    </button>
                </div>
            </div>
        </div>
    )
}

export default NotFound
