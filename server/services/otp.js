import { config } from '../config.js'
import { saveOTP, getOTP, deleteOTP } from './storage.js'

// Generate random OTP
export const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

// Send OTP (mock or real)
export const sendOTP = async (phone) => {
    const otp = generateOTP()
    const expiresAt = Date.now() + (config.otpExpiryMinutes * 60 * 1000)

    // Save OTP to storage
    saveOTP(phone, otp, expiresAt)

    if (config.useMockOTP) {
        // Mock mode - log OTP to console
        console.log(`📱 [MOCK OTP] Phone: ${phone}, OTP: ${otp}`)
        return { success: true, message: 'OTP sent (mock mode)', mockOtp: otp }
    }

    // Real Twilio integration (uncomment when ready)
    /*
    try {
      const twilio = await import('twilio')
      const client = twilio.default(config.twilio.accountSid, config.twilio.authToken)
      
      await client.messages.create({
        body: `Your CreditLens OTP is: ${otp}. Valid for ${config.otpExpiryMinutes} minutes.`,
        from: config.twilio.phoneNumber,
        to: phone
      })
      
      return { success: true, message: 'OTP sent via SMS' }
    } catch (error) {
      console.error('Twilio error:', error)
      throw new Error('Failed to send OTP')
    }
    */

    return { success: true, message: 'OTP sent' }
}

// Verify OTP
export const verifyOTP = (phone, inputOtp) => {
    if (config.useMockOTP) {
        // In mock mode, accept any 6-digit OTP
        if (inputOtp && inputOtp.length === 6) {
            deleteOTP(phone)
            return { valid: true, message: 'OTP verified (mock mode)' }
        }
        return { valid: false, message: 'Invalid OTP format' }
    }

    const stored = getOTP(phone)

    if (!stored) {
        return { valid: false, message: 'No OTP found. Please request a new one.' }
    }

    if (Date.now() > stored.expiresAt) {
        deleteOTP(phone)
        return { valid: false, message: 'OTP expired. Please request a new one.' }
    }

    if (stored.otp !== inputOtp) {
        return { valid: false, message: 'Invalid OTP' }
    }

    deleteOTP(phone)
    return { valid: true, message: 'OTP verified successfully' }
}
