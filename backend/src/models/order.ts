import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface Order {
  id?: number;
  client_id: number;
  service_id: number;
  lawyer_id: number;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  total_price: number;
  created_at?: Date;
  completed_at?: Date;
}

export class OrderModel {
  static async createOrder(order: Order): Promise<Order> {
    const query = `
      INSERT INTO orders (client_id, service_id, lawyer_id, status, total_price)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, [
      order.client_id,
      order.service_id,
      order.lawyer_id,
      'pending',
      order.total_price
    ]);
    return result.rows[0];
  }

  static async getOrderById(id: number): Promise<Order | null> {
    const query = 'SELECT * FROM orders WHERE id = $1';
    const result: QueryResult = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async getClientOrders(clientId: number): Promise<Order[]> {
    const query = 'SELECT * FROM orders WHERE client_id = $1 ORDER BY created_at DESC';
    const result: QueryResult = await pool.query(query, [clientId]);
    return result.rows;
  }

  static async getLawyerOrders(lawyerId: number): Promise<Order[]> {
    const query = 'SELECT * FROM orders WHERE lawyer_id = $1 ORDER BY created_at DESC';
    const result: QueryResult = await pool.query(query, [lawyerId]);
    return result.rows;
  }

  static async updateOrderStatus(id: number, status: Order['status']): Promise<Order> {
    const query = 'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *';
    const result: QueryResult = await pool.query(query, [status, id]);
    return result.rows[0];
  }

  static async completeOrder(id: number): Promise<Order> {
    const query = `
      UPDATE orders 
      SET status = $1, completed_at = NOW() 
      WHERE id = $2 
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, ['completed', id]);
    return result.rows[0];
  }
}
