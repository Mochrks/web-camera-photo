import { Promo } from "@/types/components/promo";

export const dummyPromos: Promo[] = [
  {
    id: 1,
    name: "Grand Opening Special",
    code: "WELCOME2026",
    description: "Welcome deal",
    discount_type: "PERCENTAGE",
    discount_value: 50,
    max_usage: 100,
    used_count: 0,
    start_at: "2026-01-01T00:00:00Z",
    end_at: "2026-12-31T23:59:59Z",
    is_active: true,
    banner_url:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Summer Vibes 2026",
    code: "SUMMER20",
    description: "Summer deal",
    discount_type: "PERCENTAGE",
    discount_value: 20,
    max_usage: 100,
    used_count: 0,
    start_at: "2026-06-01T00:00:00Z",
    end_at: "2026-08-31T23:59:59Z",
    is_active: true,
    banner_url:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
  },
];
