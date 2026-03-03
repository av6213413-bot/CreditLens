import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Load .env from server directory (works whether run from root or server/)
dotenv.config({ path: path.join(__dirname, '.env') })
// Also try root .env as fallback
dotenv.config({ path: path.join(__dirname, '..', '.env') })

export const config = {
    port: process.env.PORT || 5001,
    jwtSecret: process.env.JWT_SECRET || 'default_secret_change_me',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
    nodeEnv: process.env.NODE_ENV || 'development',

    // OTP Settings
    otpLength: 6,
    otpExpiryMinutes: 10,

    // Mock mode (set to false when real APIs are configured)
    useMockOTP: true,
    useMockDB: true,

    // Twilio (for real OTP)
    twilio: {
        accountSid: process.env.TWILIO_ACCOUNT_SID,
        authToken: process.env.TWILIO_AUTH_TOKEN,
        phoneNumber: process.env.TWILIO_PHONE_NUMBER
    }
}
