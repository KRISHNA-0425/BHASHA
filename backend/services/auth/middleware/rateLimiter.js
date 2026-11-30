import rateLimit from 'express-rate-limit';

// Strict Rate Limiter for Login: At max 3 tries per 15-minute window
export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window
    max: 3, // At max 3 tries
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    statusCode: 429,
    skip: (req) => req.method === 'OPTIONS', // Never rate limit preflight requests
    skipSuccessfulRequests: true, // Only failed login attempts consume from the 3 tries
    message: {
        success: false,
        message: 'Too many login attempts. Please try again after 15 minutes.'
    },
    handler: (req, res, next, options) => {
        return res.status(options.statusCode).json(options.message);
    }
});
