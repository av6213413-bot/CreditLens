import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import DashboardLayout from './components/DashboardLayout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Upload from './pages/Upload'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Transactions from './pages/Transactions'
import Loans from './pages/Loans'
import Insights from './pages/Insights'
import Support from './pages/Support'
import NotFound from './pages/NotFound'
import { useAuth } from './context/AuthContext'

// Protected Route wrapper - redirects to /login if not authenticated
function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#0a0015' }}>
                <div className="loading-spinner" />
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return children
}

// Guest Route wrapper - redirects to /dashboard if already authenticated
function GuestRoute({ children }) {
    const { isAuthenticated, loading } = useAuth()

    if (loading) return null

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />
    }

    return children
}

function App() {
    const location = useLocation()

    // Pages that should show the shared navbar
    const showNavbar = ['/', '/upload'].includes(location.pathname)

    return (
        <>
            {showNavbar && <Navbar />}
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
                <Route path="/signup" element={<GuestRoute><Signup /></GuestRoute>} />
                <Route path="/upload" element={<Upload />} />

                {/* Protected dashboard routes with layout */}
                <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><DashboardLayout><Profile /></DashboardLayout></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><DashboardLayout><Settings /></DashboardLayout></ProtectedRoute>} />
                <Route path="/transactions" element={<ProtectedRoute><DashboardLayout><Transactions /></DashboardLayout></ProtectedRoute>} />
                <Route path="/loans" element={<ProtectedRoute><DashboardLayout><Loans /></DashboardLayout></ProtectedRoute>} />
                <Route path="/insights" element={<ProtectedRoute><DashboardLayout><Insights /></DashboardLayout></ProtectedRoute>} />
                <Route path="/support" element={<ProtectedRoute><DashboardLayout><Support /></DashboardLayout></ProtectedRoute>} />

                {/* 404 catch-all */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    )
}

export default App
