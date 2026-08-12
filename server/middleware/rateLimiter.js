// Simple in-memory rate limiter middleware for sensitive endpoints

const requestCounts = new Map();

const rateLimiter = (options = {}) => {
    const windowMs = options.windowMs || 15 * 60 * 1000; // 15 minutes default
    const maxRequests = options.max || 100; // 100 requests default
    const message = options.message || "Too many requests from this IP, please try again later.";

    return (req, res, next) => {
        const ip = req.ip || req.headers["x-forwarded-for"] || req.socket.remoteAddress;
        const now = Date.now();

        if (!requestCounts.has(ip)) {
            requestCounts.set(ip, { count: 1, resetTime: now + windowMs });
            return next();
        }

        const record = requestCounts.get(ip);

        if (now > record.resetTime) {
            record.count = 1;
            record.resetTime = now + windowMs;
            return next();
        }

        record.count += 1;

        if (record.count > maxRequests) {
            return res.status(429).json({
                success: false,
                message: message
            });
        }

        next();
    };
};

module.exports = rateLimiter;
