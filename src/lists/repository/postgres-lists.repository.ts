import { Pool } from 'pg';
import { Injectable } from '@nestjs/common';
import { ListsRepository } from './lists.repository';
import { ListItem } from '../models/lists.interfaces';
import { ErrorCode, ErrorMessage } from '../constants/errors.constants';

@Injectable()
export class PostgresListsRepository implements ListsRepository {
  constructor(private readonly pool: Pool) {}

  async getItems(): Promise<ListItem[]> {
    const result = await this.pool.query(
      `
      SELECT id, title, is_completed
      FROM list_items
      WHERE list_id = $1
      ORDER BY created_at
      `,
    );

    return result.rows;
  }

  async addItem(title: string, isUrgent: boolean, store?: string): Promise<ListItem> {
    const result = await this.pool.query(
      `
      INSERT INTO list_items (list_id, title)
      VALUES ($1, $2)
      RETURNING id, title, is_completed
      `,
      [title],
    );

    return result.rows[0];
  }

  async toggleItem(itemId: string): Promise<void> {
    await this.pool.query(
      `
      UPDATE list_items
      SET is_completed = true
      WHERE id = $1
      `,
      [itemId],
    );
  }

  async deleteItem(itemId: string): Promise<ListItem> {
    const result = await this.pool.query(
      `
      DELETE FROM list_items
      WHERE id = $1
      RETURNING *;
      `,
      [itemId],
    );

    if (result.rowCount === 0) {
      throw new Error(ErrorMessage[ErrorCode.ItemNotFound](itemId));
    }

    return result.rows[0];
  }
}
