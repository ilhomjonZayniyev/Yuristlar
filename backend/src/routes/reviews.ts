import express, { Router, Request, Response } from 'express';
import { ReviewModel } from '../models/review';
import { clientOnly } from '../middleware/auth';

interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string };
}

const router: Router = express.Router();

router.post('/', clientOnly, async (req: AuthRequest, res: Response) => {
  try {
    const { lawyer_id, order_id, rating, comment } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const review = await ReviewModel.createReview({
      lawyer_id,
      client_id: req.user!.id,
      order_id,
      rating,
      comment
    });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review' });
  }
});

router.get('/lawyer/:lawyerId', async (req: Request, res: Response) => {
  try {
    const reviews = await ReviewModel.getReviewsByLawyer(parseInt(req.params.lawyerId));
    const avgRating = await ReviewModel.getLawyerAverageRating(parseInt(req.params.lawyerId));
    res.json({ reviews, avgRating });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

router.delete('/:id', clientOnly, async (req: AuthRequest, res: Response) => {
  try {
    await ReviewModel.deleteReview(parseInt(req.params.id));
    res.json({ message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

export default router;
