import { getCategoryCards } from "@/models/category-cards";

export function GET() {
  return Response.json({
    categories: getCategoryCards(),
  });
}
