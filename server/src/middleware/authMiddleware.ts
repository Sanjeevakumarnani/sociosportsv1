import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';

const JWT_SECRET = process.env.JWT_SECRET || 'sociosports-secret-key';

const logToFile = (msg: string) => {
    try {
        fs.appendFileSync(path.join(process.cwd(), 'debug_auth.log'), `${new Date().toISOString()} ${msg}\n`);
    } catch (e) { }
};

console.log(`[AuthMiddleware] JWT_SECRET detected with prefix: ${JWT_SECRET.substring(0, 5)}...`);

export interface AuthRequest extends Request {
    user?: any;
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    logToFile(`[AuthMiddleware] Received Request: ${req.method} ${req.url} | Token Present: ${!!token}`);

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
        if (err) {
            const errorDetails = {
                name: err.name,
                message: err.message,
                expiredAt: (err as any).expiredAt,
                tokenPrefix: token.substring(0, 15),
                secretUsedPrefix: JWT_SECRET.substring(0, 5)
            };
            console.error('[AuthMiddleware] JWT Verification Failed:', errorDetails);
            logToFile(`[AuthMiddleware] Verification Failed: ${JSON.stringify(errorDetails)}`);

            // Provide more specific message for common errors
            let message = 'Invalid token';
            if (err.name === 'TokenExpiredError') {
                message = 'Token has expired. Please log in again.';
            } else if (err.name === 'JsonWebTokenError') {
                message = 'Invalid session. Please log in again.';
            }

            return res.status(403).json({ message });
        }
        req.user = user;
        next();
    });
};

export const optionalAuthenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return next();
    }

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
        if (!err) {
            req.user = user;
        }
        next();
    });
};

export const isAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || req.user.role !== 'ADMIN') {
        return res.status(403).json({ message: 'Forbidden: Admin access required' });
    }
    next();
};

export const requireAdmin = isAdmin;
