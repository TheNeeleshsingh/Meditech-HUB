import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductsClient from "./ProductsClient";

export default async function AdminProducts() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'ADMIN') {
    redirect('/admin/login');
  }

  const products = await prisma.product.findMany({
    orderBy: { name: 'asc' }
  });

  return <ProductsClient initialProducts={products} />;
}
