import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";
import type {
  ApiResponse,
  Product,
  UpdateProductBody,
} from "@/types/products";

type ProductRow = Product & RowDataPacket;

interface RouteContext {
  params: Promise<{ id: string }>;
}

// GET /api/products/[id] : ดึงข้อมูลสินค้าตาม id
export async function GET(
  _request: Request,
  { params }: RouteContext
): Promise<NextResponse<Product[] | ApiResponse>> {
  const { id } = await params;
  const products = await query<ProductRow[]>({
    query: "SELECT * FROM products WHERE id = ?",
    values: [id],
  });

  if (products.length === 0) {
    return NextResponse.json(
      { message: "error", status: 404 },
      { status: 404 }
    );
  }

  return NextResponse.json(products, { status: 200 });
}

// PUT /api/products/[id] : แก้ไขข้อมูลสินค้าตาม id
export async function PUT(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse>> {
  const { id } = await params;
  const { product_name, category, price, stock }: UpdateProductBody =
    await request.json();

  const result = await query<ResultSetHeader>({
    query:
      "UPDATE products SET product_name = ?, category = ?, price = ?, stock = ? WHERE id = ?",
    values: [product_name, category, price, stock, id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      product: { id: Number(id), product_name, category, price, stock },
    },
    { status: success ? 200 : 404 }
  );
}

// DELETE /api/products/[id] : ลบข้อมูลสินค้าตาม id
export async function DELETE(
  _request: Request,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse>> {
  const { id } = await params;

  const result = await query<ResultSetHeader>({
    query: "DELETE FROM products WHERE id = ?",
    values: [id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      product: { id: Number(id) },
    },
    { status: success ? 200 : 404 }
  );
}
