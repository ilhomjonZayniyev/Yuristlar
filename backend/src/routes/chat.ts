import express, { Router, Request, Response } from 'express';
import { ChatModel } from '../models/chat';
import { authMiddleware } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

router.post('/messages', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { recipient_id, message, order_id } = req.body;

    if (!recipient_id || !message || !order_id) {
      return res.status(400).json({ error: 'Barcha maydonlar majburiy' });
    }

    const result = await ChatModel.sendMessage({
      sender_id: req.user!.id,
      recipient_id,
      message,
      order_id
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Xabar yuborishda xatolik' });
  }
});

router.get('/messages/:orderId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const messages = await ChatModel.getConversation(parseInt(req.params.orderId));
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Xabarlarni olishda xatolik' });
  }
});

router.get('/conversations', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const conversations = await ChatModel.getUserConversations(req.user!.id);
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: 'Suhbatlarni olishda xatolik' });
  }
});

export default router;
