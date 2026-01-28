import { Pool, QueryResult } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

interface Message {
  id?: number;
  sender_id: number;
  recipient_id: number;
  message: string;
  order_id: number;
  created_at?: Date;
}

export class ChatModel {
  static async sendMessage(message: Message): Promise<Message> {
    const query = `
      INSERT INTO messages (sender_id, recipient_id, message, order_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result: QueryResult = await pool.query(query, [
      message.sender_id,
      message.recipient_id,
      message.message,
      message.order_id
    ]);
    return result.rows[0];
  }

  static async getConversation(orderId: number): Promise<Message[]> {
    const query = `
      SELECT * FROM messages 
      WHERE order_id = $1 
      ORDER BY created_at ASC
    `;
    const result: QueryResult = await pool.query(query, [orderId]);
    return result.rows;
  }

  static async getUserConversations(userId: number): Promise<any[]> {
    const query = `
      SELECT DISTINCT 
        order_id, 
        CASE 
          WHEN sender_id = $1 THEN recipient_id 
          ELSE sender_id 
        END as other_user_id,
        MAX(created_at) as last_message_time
      FROM messages
      WHERE sender_id = $1 OR recipient_id = $1
      GROUP BY order_id, other_user_id
      ORDER BY last_message_time DESC
    `;
    const result: QueryResult = await pool.query(query, [userId]);
    return result.rows;
  }
}
