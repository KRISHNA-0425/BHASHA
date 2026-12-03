import rateLimit from 'express-rate-limit';
import { hasValidInternalSecret } from '../utils/internalAuth.js';

// Global API rate limiter for Gateway
export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window
    max: 150, // Limit each IP to 150 requests per window
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    statusCode: 429,
    skip: (req) => req.method === 'OPTIONS' || hasValidInternalSecret(req), // Never rate limit preflights or authenticated internal service syncs
    message: {
        success: false,
        message: 'Too many requests from this IP. Please try again later.'
    },
    handler: (req, res, next, options) => {
        return res.status(options.statusCode).json(options.message);
    }
});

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
