import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface Payment {
  id?: number;
  order_id: number;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  payment_method: string;
  transaction_id?: string;
  created_at?: Date;
}

export class PaymentModel {
  static async createPayment(payment: Payment): Promise<Payment> {
    const query = `
      INSERT INTO payments (order_id, amount, status, payment_method)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, [
      payment.order_id,
      payment.amount,
      'pending',
      payment.payment_method
    ]);
    return result.rows[0];
  }

  static async getPaymentByOrderId(orderId: number): Promise<Payment | null> {
    const query = 'SELECT * FROM payments WHERE order_id = $1';
    const result: QueryResult = await pool.query(query, [orderId]);
    return result.rows[0] || null;
  }

  static async updatePaymentStatus(id: number, status: Payment['status'], transactionId?: string): Promise<Payment> {
    const query = transactionId
      ? 'UPDATE payments SET status = $1, transaction_id = $2 WHERE id = $3 RETURNING *'
      : 'UPDATE payments SET status = $1 WHERE id = $2 RETURNING *';
    
    const params = transactionId ? [status, transactionId, id] : [status, id];
    const result: QueryResult = await pool.query(query, params);
    return result.rows[0];
  }

  static async getOrderPayments(orderId: number): Promise<Payment[]> {
    const query = 'SELECT * FROM payments WHERE order_id = $1 ORDER BY created_at DESC';
    const result: QueryResult = await pool.query(query, [orderId]);
    return result.rows;
  }
}
