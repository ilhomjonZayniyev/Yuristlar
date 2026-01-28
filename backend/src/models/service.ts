import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface Service {
  id?: number;
  lawyer_id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  duration_hours: number;
  created_at?: Date;
}

export class ServiceModel {
  static async createService(service: Service): Promise<Service> {
    const query = `
      INSERT INTO services (lawyer_id, title, description, price, category, duration_hours)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, [
      service.lawyer_id,
      service.title,
      service.description,
      service.price,
      service.category,
      service.duration_hours
    ]);
    return result.rows[0];
  }

  static async getServiceById(id: number): Promise<Service | null> {
    const query = 'SELECT * FROM services WHERE id = $1';
    const result: QueryResult = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async getServicesByLawyer(lawyerId: number): Promise<Service[]> {
    const query = 'SELECT * FROM services WHERE lawyer_id = $1';
    const result: QueryResult = await pool.query(query, [lawyerId]);
    return result.rows;
  }

  static async getAllServices(category?: string): Promise<Service[]> {
    let query = 'SELECT * FROM services';
    if (category) {
      query += ` WHERE category = $1`;
      const result: QueryResult = await pool.query(query, [category]);
      return result.rows;
    }
    const result: QueryResult = await pool.query(query);
    return result.rows;
  }

  static async updateService(id: number, updates: Partial<Service>): Promise<Service> {
    const fields = Object.keys(updates)
      .map((key, index) => `${key} = $${index + 1}`)
      .join(', ');
    const values = Object.values(updates);
    values.push(id);

    const query = `
      UPDATE services 
      SET ${fields}
      WHERE id = $${values.length}
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, values);
    return result.rows[0];
  }

  static async deleteService(id: number): Promise<void> {
    await pool.query('DELETE FROM services WHERE id = $1', [id]);
  }
}
