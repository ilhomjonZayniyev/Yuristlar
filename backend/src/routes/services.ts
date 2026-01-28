import express, { Router, Request, Response } from 'express';
import { ServiceModel } from '../models/service';
import { authMiddleware, lawyerOnly } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    const services = await ServiceModel.getAllServices(category as string);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const service = await ServiceModel.getServiceById(parseInt(req.params.id));
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

router.post('/', authMiddleware, lawyerOnly, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, price, category, duration_hours } = req.body;
    const service = await ServiceModel.createService({
      lawyer_id: req.user!.id,
      title,
      description,
      price,
      category,
      duration_hours
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create service' });
  }
});

router.put('/:id', authMiddleware, lawyerOnly, async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServiceModel.getServiceById(parseInt(req.params.id));
    if (!service || service.lawyer_id !== req.user!.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    const updated = await ServiceModel.updateService(parseInt(req.params.id), req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update service' });
  }
});

router.delete('/:id', authMiddleware, lawyerOnly, async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServiceModel.getServiceById(parseInt(req.params.id));
    if (!service || service.lawyer_id !== req.user!.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    await ServiceModel.deleteService(parseInt(req.params.id));
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

export default router;
