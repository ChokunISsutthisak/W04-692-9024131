export interface Product {
  id: number;
  product_name: string;
  category: string;
  price: number;
  stock: number;
  created_at?: string | null;
  updated_at?: string | null;
}

export type CreateProductBody = Omit<Product, "id" | "created_at" | "updated_at">;

export type UpdateProductBody = Omit<Product, "id" | "created_at" | "updated_at">;

export interface ApiResponse {
  message: "success" | "error";
  status: number;
  product?: Partial<Product>;
}
