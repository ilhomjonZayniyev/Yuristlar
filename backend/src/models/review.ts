import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface Review {
  id?: number;
  lawyer_id: number;
  client_id: number;
  order_id: number;
  rating: number;
  comment: string;
  created_at?: Date;
}

export class ReviewModel {
  static async createReview(review: Review): Promise<Review> {
    const query = `
      INSERT INTO reviews (lawyer_id, client_id, order_id, rating, comment)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, [
      review.lawyer_id,
      review.client_id,
      review.order_id,
      review.rating,
      review.comment
    ]);
    return result.rows[0];
  }

  static async getReviewsByLawyer(lawyerId: number): Promise<Review[]> {
    const query = 'SELECT * FROM reviews WHERE lawyer_id = $1 ORDER BY created_at DESC';
    const result: QueryResult = await pool.query(query, [lawyerId]);
    return result.rows;
  }

  static async getLawyerAverageRating(lawyerId: number): Promise<number> {
    const query = 'SELECT AVG(rating) as avg_rating FROM reviews WHERE lawyer_id = $1';
    const result: QueryResult = await pool.query(query, [lawyerId]);
    return result.rows[0]?.avg_rating || 0;
  }

  static async deleteReview(id: number): Promise<void> {
    await pool.query('DELETE FROM reviews WHERE id = $1', [id]);
  }
}
