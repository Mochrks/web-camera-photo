export interface Promo {
  id: number;
  code: string;
  name: string;
  description: string | null;
  banner_url: string;
  discount_type: string;
  discount_value: string | number;
  max_usage: number;
  used_count: number;
  start_at: string;
  end_at: string;
  is_active: boolean;
}

export interface PromoFormValues {
  id?: number;
  code: string;
  name: string;
  description: string | null;
  discount_type: string;
  discount_value: number;
  max_usage: number;
  start_at: string;
  end_at: string;
  is_active: boolean;
  banner?: File;
}
