import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { config } from './config.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/user.js'
import transactionRoutes from './routes/transactions.js'
import scoreRoutes from './routes/score.js'
import loanRoutes from './routes/loans.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// Trust proxy (Railway runs behind a reverse proxy)
app.set('trust proxy', 1)

// CORS - allow same-origin in production, specific origins in dev
const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:5173',
    process.env.FRONTEND_URL,
    process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : null
].filter(Boolean)

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (same-origin, mobile apps, Postman)
        if (!origin) return callback(null, true)
        if (allowedOrigins.includes(origin) || config.nodeEnv === 'production') {
            return callback(null, true)
        }
        callback(null, true) // Allow all in dev
    },
    credentials: true
}))

app.use(express.json({ limit: '10mb' }))

// Serve static files from dist (production build)
const distPath = path.join(__dirname, '../dist')
app.use(express.static(distPath))

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'CreditLens API is running',
        environment: config.nodeEnv,
        mockMode: config.useMockOTP ? 'OTP mocked' : 'Real OTP',
        timestamp: new Date().toISOString()
    })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/score', scoreRoutes)
app.use('/api/loans', loanRoutes)

// Serve React app for all non-API routes (SPA fallback)
app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
})

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message)
    res.status(err.status || 500).json({
        error: true,
        message: config.nodeEnv === 'production' ? 'Internal server error' : err.message
    })
})

// Start server — bind to 0.0.0.0 for Railway/Docker
const HOST = '0.0.0.0'
app.listen(config.port, HOST, () => {
    console.log(`
  CreditLens API running
  Port:     ${config.port}
  Host:     ${HOST}
  Env:      ${config.nodeEnv}
  Mock OTP: ${config.useMockOTP ? 'Enabled' : 'Disabled'}
  Storage:  ${config.useMockDB ? 'File-based' : 'Database'}
  `)
})
