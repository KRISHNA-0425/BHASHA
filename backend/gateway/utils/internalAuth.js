import crypto from 'node:crypto';

/**
 * Verifies service-to-service calls from trusted internal microservices (e.g. bhasha-terminal)
 * using constant-time comparison against INTERNAL_API_SECRET.
 */
export const hasValidInternalSecret = (req) => {
    const expected = process.env.INTERNAL_API_SECRET;
    const provided = req.headers?.['x-internal-secret'];
    if (!expected || typeof provided !== 'string' || !provided) {
        return false;
    }

    const expectedBuf = Buffer.from(expected);
    const providedBuf = Buffer.from(provided);
    return expectedBuf.length === providedBuf.length && crypto.timingSafeEqual(expectedBuf, providedBuf);
};
