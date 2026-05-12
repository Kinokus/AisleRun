export type EntityId = string;
export type Timestamp = string;

export type CategoryId = EntityId;
export type ItemId = EntityId;

export interface Category {
  id: CategoryId;
  name: string;
}

export type CategoryRecord = Category;

export interface Item {
  id: ItemId;
  name: string;
  description: string;
  category: Category;
}

export interface ItemRecord {
  id: ItemId;
  name: string;
  description: string;
  categoryId: CategoryId;
}

export interface ItemToBuy {
  item: Item;
  dateAdded: Timestamp;
  done: boolean;
  doneDate: Timestamp | null;
  donePrice?: number;
}

export interface ItemToBuyRecord {
  itemId: ItemId;
  dateAdded: Timestamp;
  done: boolean;
  doneDate: Timestamp | null;
  donePrice?: number;
}
