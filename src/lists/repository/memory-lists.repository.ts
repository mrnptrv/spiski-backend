import { Injectable } from "@nestjs/common";
import { ListsRepository } from "./lists.repository";
import { List, ListItem } from "../models/lists.interfaces";
import { randomUUID, UUID } from "crypto";

@Injectable()
export class MemoryListsRepository implements ListsRepository {
  private items: ListItem[] = [
    {
      id: randomUUID(),
      title: 'Пиво',
      store: 'К&Б',
      isCompleted: false,
    },
    {
      id: randomUUID(),
      title: 'Тунец бонито',
      store: 'Ашан',
      isCompleted: true,
    },
    {
      id: randomUUID(),
      title: 'Гребешки',
      isCompleted: false,
    },
  ];

  public async getItems(): Promise<ListItem[]> {
    return this.items ?? [];
  }

  public async addItem(title: string, isUrgent: boolean, store?: string): Promise<ListItem> {
    const newItem: ListItem = {
      id: randomUUID(),
      title,
      isUrgent,
      isCompleted: false,
    };

    if (store) newItem.store = store;

    this.items.push(newItem);

    return newItem;
  }

  public async toggleItem(itemId: UUID): Promise<void> {
    const item = this.items.find((item) => item.id === itemId);

    if (item) {
      item.isCompleted = !item.isCompleted;
    }
  }

  public async deleteItem(itemId: UUID): Promise<ListItem> {
    const indexToDelete = this.items.findIndex((item) => item.id === itemId);
    const itemToDelete = this.items[indexToDelete];

    if (indexToDelete > -1) {
      this.items.splice(indexToDelete, 1);
    }

    return itemToDelete;
  }
}
