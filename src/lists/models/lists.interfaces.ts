import { UUID } from "crypto";

export interface List {
  id: UUID;
  title: string;
  items: ListItem[];
}

export interface ListItem {
  id: UUID;
  title: string;
  isCompleted: boolean;
  isUrgent?: boolean;
  store?: string;
}
