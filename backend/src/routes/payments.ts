import express, { Router, Request, Response } from 'express';
import { PaymentModel } from '../models/payment';
import { OrderModel } from '../models/order';
import { authMiddleware } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

router.post('/create-payment', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { order_id, payment_method } = req.body;

    const order = await OrderModel.getOrderById(order_id);
    if (!order) {
      return res.status(404).json({ error: 'Buyurtma topilmadi' });
    }

    const payment = await PaymentModel.createPayment({
      order_id,
      amount: order.total_price,
      status: 'pending',
      payment_method
    });

    res.status(201).json({
      payment,
      message: 'To\'lov boshlandi. Iltimos, tasdiqlang.'
    });
  } catch (error) {
    res.status(500).json({ error: 'To\'lov yaratish muvaffaqiyatsiz' });
  }
});

router.get('/order/:orderId', async (req: Request, res: Response) => {
  try {
    const payment = await PaymentModel.getPaymentByOrderId(parseInt(req.params.orderId));
    if (!payment) {
      return res.status(404).json({ error: 'To\'lov topilmadi' });
    }
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: 'To\'lovni olishda xatolik' });
  }
});

router.patch('/:id/confirm', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { transaction_id } = req.body;
    const payment = await PaymentModel.updatePaymentStatus(
      parseInt(req.params.id),
      'completed',
      transaction_id
    );

    // Update order status
    await OrderModel.updateOrderStatus(payment.order_id, 'accepted');

    res.json({
      payment,
      message: 'To\'lov muvaffaqiyatli tasdiqlandy'
    });
  } catch (error) {
    res.status(500).json({ error: 'To\'lovni tasdiqlashda xatolik' });
  }
});

export default router;
