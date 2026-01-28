import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface AdminLog {
  id?: number;
  action: string;
  user_id: number;
  description: string;
  created_at?: Date;
}

export class AdminModel {
  static async createLog(log: AdminLog): Promise<AdminLog> {
    const query = `
      INSERT INTO admin_logs (action, user_id, description)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, [
      log.action,
      log.user_id,
      log.description
    ]);
    return result.rows[0];
  }

  static async getLogs(limit: number = 100): Promise<AdminLog[]> {
    const query = 'SELECT * FROM admin_logs ORDER BY created_at DESC LIMIT $1';
    const result: QueryResult = await pool.query(query, [limit]);
    return result.rows;
  }

  static async getStatistics(): Promise<any> {
    const query = `
      SELECT 
        (SELECT COUNT(*) FROM users WHERE role = 'client') as total_clients,
        (SELECT COUNT(*) FROM users WHERE role = 'lawyer') as total_lawyers,
        (SELECT COUNT(*) FROM services) as total_services,
        (SELECT COUNT(*) FROM orders) as total_orders,
        (SELECT SUM(total_price) FROM orders WHERE status = 'completed') as total_revenue
    `;
    const result: QueryResult = await pool.query(query);
    return result.rows[0];
  }

  static async getUserStats(): Promise<any[]> {
    const query = `
      SELECT 
        u.id,
        u.full_name,
        u.role,
        COUNT(DISTINCT o.id) as orders_count,
        AVG(r.rating) as avg_rating
      FROM users u
      LEFT JOIN orders o ON u.id = o.client_id OR u.id = o.lawyer_id
      LEFT JOIN reviews r ON u.id = r.lawyer_id
      GROUP BY u.id, u.full_name, u.role
      ORDER BY orders_count DESC
    `;
    const result: QueryResult = await pool.query(query);
    return result.rows;
  }
}
