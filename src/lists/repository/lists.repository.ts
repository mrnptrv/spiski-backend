import { ListItem } from "../models/lists.interfaces";

export interface ListsRepository {
  getItems(): Promise<ListItem[]>;
  addItem(title: string, isUrgent: boolean, store?: string): Promise<ListItem>;
  toggleItem(itemId: string): Promise<void>;
  deleteItem(title: string): Promise<ListItem>;
}
