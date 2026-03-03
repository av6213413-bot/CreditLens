import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI, setToken, getToken, removeToken } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    useEffect(() => {
        // Check for existing token on mount
        const token = getToken()
        const storedUser = localStorage.getItem('user')

        if (token && storedUser) {
            try {
                setUser(JSON.parse(storedUser))
                setIsAuthenticated(true)
            } catch {
                localStorage.removeItem('user')
                localStorage.removeItem('isLoggedIn')
                removeToken()
            }
        }
        setLoading(false)
    }, [])

    const login = async (phone, password) => {
        const response = await authAPI.login(phone, password)
        setToken(response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('isLoggedIn', 'true')
        setUser(response.user)
        setIsAuthenticated(true)
        return response
    }

    const loginWithOTP = async (phone) => {
        const response = await authAPI.loginWithOTP(phone)
        setToken(response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('isLoggedIn', 'true')
        setUser(response.user)
        setIsAuthenticated(true)
        return response
    }

    const signup = async (data) => {
        const response = await authAPI.signup(data)
        setToken(response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        localStorage.setItem('isLoggedIn', 'true')
        setUser(response.user)
        setIsAuthenticated(true)
        return response
    }

    const logout = () => {
        removeToken()
        localStorage.removeItem('user')
        localStorage.removeItem('isLoggedIn')
        setUser(null)
        setIsAuthenticated(false)
    }

    const updateUser = (updates) => {
        const updated = { ...user, ...updates }
        setUser(updated)
        localStorage.setItem('user', JSON.stringify(updated))
    }

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            isAuthenticated,
            login,
            loginWithOTP,
            signup,
            logout,
            updateUser
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}
