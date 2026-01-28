import express, { Router, Request, Response } from 'express';
import { OrderModel } from '../models/order';
import { lawyerOnly, clientOnly } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

router.post('/', clientOnly, async (req: AuthRequest, res: Response) => {
  try {
    const { service_id, lawyer_id, total_price } = req.body;
    const order = await OrderModel.createOrder({
      client_id: req.user!.id,
      service_id,
      lawyer_id,
      status: 'pending',
      total_price
    });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

router.get('/my-orders', async (req: AuthRequest, res: Response) => {
  try {
    let orders;
    if (req.user!.role === 'client') {
      orders = await OrderModel.getClientOrders(req.user!.id);
    } else {
      orders = await OrderModel.getLawyerOrders(req.user!.id);
    }
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const order = await OrderModel.getOrderById(parseInt(req.params.id));
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

router.patch('/:id/accept', lawyerOnly, async (req: AuthRequest, res: Response) => {
  try {
    const order = await OrderModel.updateOrderStatus(parseInt(req.params.id), 'accepted');
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to accept order' });
  }
});

router.patch('/:id/complete', lawyerOnly, async (req: AuthRequest, res: Response) => {
  try {
    const order = await OrderModel.completeOrder(parseInt(req.params.id));
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to complete order' });
  }
});

router.patch('/:id/cancel', async (req: AuthRequest, res: Response) => {
  try {
    const order = await OrderModel.updateOrderStatus(parseInt(req.params.id), 'cancelled');
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to cancel order' });
  }
});

export default router;
