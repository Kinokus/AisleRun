# AisleRun

A print-first shopping list app that groups items by supermarket categories, making it easier to shop aisle by aisle instead of jumping around the store.

## Why

Most shopping list apps are optimized for phones. AisleRun is optimized for the actual supermarket trip:

- items grouped by category
- a clean printable A4 layout
- quick overview through category cards
- exports for people who want to keep or share the list outside the app

## MVP Features

- Create and manage shopping lists
- Add items with quantity and category
- View the current list as category cards on the main screen
- Print a clean A4 shopping sheet
- Download a list as a file
- Keep the data in PostgreSQL

## Planned Features

- Export to external note tools
- Store-specific category ordering
- Optimal in-store route planning
- Fastest-shopping challenge
- Best-value-shopping challenge
- Compact printable cards adapted for small hole-punch tools

## Tech Stack

- React
- Next.js
- PostgreSQL

## Product Principles

1. **Print-first, not print-later**  
   The printable version is a core interface, not an afterthought.

2. **Category-first navigation**  
   Lists should follow the shopper's movement through the store.

3. **Simple input, structured output**  
   Adding items should stay quick, while the final list remains organized.

4. **Future-ready data model**  
   The first version should stay simple, but support store layouts and route optimization later.

## MVP Scope

### In scope

- One shopping list with categorized items
- Category cards
- A4 print view
- Basic CRUD for items
- PostgreSQL persistence
- File export

### Out of scope for the first version

- Route optimization
- Price comparison
- Gamification
- Full product catalog
- Advanced multi-user collaboration

## Initial Data Model

### `shopping_lists`

- `id`
- `title`
- `created_at`
- `updated_at`

### `categories`

- `id`
- `name`
- `sort_order`

### `list_items`

- `id`
- `list_id`
- `category_id`
- `name`
- `quantity`
- `unit`
- `note`
- `is_checked`
- `sort_order`
- `created_at`
- `updated_at`

## Suggested Pages

- `/` — current shopping list dashboard with category cards
- `/lists/[id]` — list editing page
- `/lists/[id]/print` — printable A4 version

## Suggested API / Server Actions

- create list
- add item
- update item
- delete item
- toggle item checked
- reorder items
- export list

## Future Data Model Extensions

When store-specific navigation is added:

### `stores`

- `id`
- `name`

### `store_categories`

- `store_id`
- `category_id`
- `aisle_label`
- `sort_order`

This will allow the same shopping list to be printed in the order of a specific supermarket.

## Development Goals

The first milestone is successful when a user can:

1. open the app
2. add items quickly
3. see them grouped by category
4. print a readable A4 sheet
5. reuse the same list later



This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
