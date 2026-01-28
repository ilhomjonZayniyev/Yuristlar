import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret-key') as AuthRequest['user'];
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

export const lawyerOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'lawyer') {
    return res.status(403).json({ error: 'Only lawyers can access this' });
  }
  next();
};

export const clientOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'client') {
    return res.status(403).json({ error: 'Only clients can access this' });
  }
  next();
};
