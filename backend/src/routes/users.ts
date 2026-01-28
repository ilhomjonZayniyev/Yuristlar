import express, { Router, Request, Response } from 'express';
import { UserModel } from '../models/user';
import { lawyerOnly } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

router.get('/profile', async (req: AuthRequest, res: Response) => {
  try {
    const user = await UserModel.getUserById(req.user!.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

router.put('/profile', async (req: AuthRequest, res: Response) => {
  try {
    const updates = req.body;
    const user = await UserModel.updateUser(req.user!.id, updates);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

router.get('/lawyers', async (req: Request, res: Response) => {
  try {
    const lawyers = await UserModel.getAllLawyers();
    res.json(lawyers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch lawyers' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await UserModel.getUserById(parseInt(req.params.id));
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

export default router;
