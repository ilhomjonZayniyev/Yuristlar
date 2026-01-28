import express, { Router, Request, Response } from 'express';
import { AdminModel } from '../models/admin';
import { authMiddleware } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const adminOnly = (req: AuthRequest, res: Response, next: any) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Faqat admin kirishi mumkin' });
  }
  next();
};

const router: Router = express.Router();

// Get statistics
router.get('/statistics', authMiddleware, adminOnly, async (req: Request, res: Response) => {
  try {
    const stats = await AdminModel.getStatistics();
    const userStats = await AdminModel.getUserStats();
    res.json({ overall: stats, users: userStats });
  } catch (error) {
    res.status(500).json({ error: 'Statistikani olishda xatolik' });
  }
});

// Get admin logs
router.get('/logs', authMiddleware, adminOnly, async (req: Request, res: Response) => {
  try {
    const { limit } = req.query;
    const logs = await AdminModel.getLogs(parseInt(limit as string) || 100);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Loglarni olishda xatolik' });
  }
});

// Get user statistics
router.get('/user-stats', authMiddleware, adminOnly, async (req: Request, res: Response) => {
  try {
    const stats = await AdminModel.getUserStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Foydalanuvchi statistikasini olishda xatolik' });
  }
});

export default router;
