# Shopping Data Structures

These types describe the shared shopping data model for the frontend and backend.

## Conventions

- `EntityId` is a string identifier used for records on both sides.
- `Timestamp` is an ISO 8601 string, such as `2026-05-12T06:03:00.000Z`.
- Frontend types keep related objects hydrated for display.
- Backend record types store relations by id so they map cleanly to database foreign keys.
- `doneDate` is `null` until the item is marked as done.

## Category

Represents a supermarket category or aisle grouping.

```ts
interface Category {
  id: CategoryId;
  name: string;
}
```

`CategoryRecord` uses the same shape because it has no nested relations.

## Item

Frontend shape for a catalog item. The category is hydrated so UI code can render the item and its category together.

```ts
interface Item {
  id: ItemId;
  name: string;
  description: string;
  category: Category;
}
```

Backend storage shape for an item. The related category is stored as `categoryId`.

```ts
interface ItemRecord {
  id: ItemId;
  name: string;
  description: string;
  categoryId: CategoryId;
}
```

## ItemToBuy

Frontend shape for a shopping-list entry. The item is hydrated for display and interaction.

```ts
interface ItemToBuy {
  item: Item;
  dateAdded: Timestamp;
  done: boolean;
  doneDate: Timestamp | null;
  donePrice?: number;
}
```

Backend storage shape for a shopping-list entry. The item relation is stored as `itemId`.

```ts
interface ItemToBuyRecord {
  itemId: ItemId;
  dateAdded: Timestamp;
  done: boolean;
  doneDate: Timestamp | null;
  donePrice?: number;
}
```
