import express, { Router, Request, Response } from 'express';
import { ServiceModel } from '../models/service';
import { ReviewModel } from '../models/review';
import { authMiddleware, lawyerOnly } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

// Get lawyer profile with services and rating
router.get('/lawyer/:id', async (req: Request, res: Response) => {
  try {
    const lawyerId = parseInt(req.params.id);
    const services = await ServiceModel.getServicesByLawyer(lawyerId);
    const avgRating = await ReviewModel.getLawyerAverageRating(lawyerId);
    const reviews = await ReviewModel.getReviewsByLawyer(lawyerId);

    res.json({
      lawyer_id: lawyerId,
      services_count: services.length,
      services,
      average_rating: avgRating,
      reviews_count: reviews.length,
      recent_reviews: reviews.slice(0, 5)
    });
  } catch (error) {
    res.status(500).json({ error: 'Yurist ma\'lumotlarini olishda xatolik' });
  }
});

// My services (for lawyer)
router.get('/my-services', authMiddleware, lawyerOnly, async (req: AuthRequest, res: Response) => {
  try {
    const services = await ServiceModel.getServicesByLawyer(req.user!.id);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Xizmatlarni olishda xatolik' });
  }
});

// Search services
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { category, minPrice, maxPrice, sortBy } = req.query;
    let services = await ServiceModel.getAllServices(category as string);

    if (minPrice) {
      services = services.filter(s => s.price >= parseFloat(minPrice as string));
    }
    if (maxPrice) {
      services = services.filter(s => s.price <= parseFloat(maxPrice as string));
    }

    if (sortBy === 'price-asc') {
      services.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      services.sort((a, b) => b.price - a.price);
    }

    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Qidiruvda xatolik' });
  }
});

export default router;
