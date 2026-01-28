import { Pool, QueryResult } from 'pg';
import bcrypt from 'bcryptjs';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface User {
  id?: number;
  email: string;
  password: string;
  full_name: string;
  phone: string;
  role: 'client' | 'lawyer';
  avatar_url?: string;
  bio?: string;
  created_at?: Date;
}

export class UserModel {
  static async createUser(user: User): Promise<User> {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const query = `
      INSERT INTO users (email, password, full_name, phone, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, email, full_name, phone, role, created_at
    `;
    const result: QueryResult = await pool.query(query, [
      user.email,
      hashedPassword,
      user.full_name,
      user.phone,
      user.role
    ]);
    return result.rows[0];
  }

  static async getUserByEmail(email: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result: QueryResult = await pool.query(query, [email]);
    return result.rows[0] || null;
  }

  static async getUserById(id: number): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result: QueryResult = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async updateUser(id: number, updates: Partial<User>): Promise<User> {
    const fields = Object.keys(updates)
      .map((key, index) => `${key} = $${index + 1}`)
      .join(', ');
    const values = Object.values(updates);
    values.push(id);

    const query = `
      UPDATE users 
      SET ${fields}
      WHERE id = $${values.length}
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, values);
    return result.rows[0];
  }

  static async getAllLawyers(): Promise<User[]> {
    const query = 'SELECT id, email, full_name, phone, bio, avatar_url FROM users WHERE role = $1';
    const result: QueryResult = await pool.query(query, ['lawyer']);
    return result.rows;
  }

  static async verifyPassword(email: string, password: string): Promise<boolean> {
    const user = await this.getUserByEmail(email);
    if (!user) return false;
    return bcrypt.compare(password, user.password);
  }
}
