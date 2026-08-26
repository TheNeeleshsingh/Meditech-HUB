import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const idsParam = searchParams.get('ids');

    let whereCondition: any = undefined;

    if (idsParam) {
      const idsList = idsParam.split(',').map((id) => id.trim()).filter(Boolean);
      whereCondition = {
        id: { in: idsList }
      };
    } else if (category) {
      whereCondition = {
        category: {
          contains: category.replace('-', ' '),
          mode: 'insensitive'
        }
      };
    }

    const products = await prisma.product.findMany({
      where: whereCondition,
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      name,
      category,
      subcategory,
      brand,
      modelInfo,
      modelNumber,
      shortDescription,
      fullDescription,
      usageExplanation,
      specifications,
      features,
      gallery,
      imageUrl,
      brochureUrl,
      availability,
      minPrice,
      maxPrice,
      priceDisplay,
      moq,
      leadTime,
      warranty,
      supplierName,
      isVerified,
      certifications
    } = body;

    if (!name || !category || !imageUrl) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        category,
        subcategory: subcategory || '',
        brand: brand || 'Generic',
        modelInfo: modelInfo || '',
        modelNumber: modelNumber || '',
        shortDescription: shortDescription || '',
        fullDescription: fullDescription || '',
        usageExplanation: usageExplanation || '',
        specifications: typeof specifications === 'string' ? specifications : JSON.stringify(specifications || []),
        features: typeof features === 'string' ? features : JSON.stringify(features || []),
        gallery: typeof gallery === 'string' ? gallery : JSON.stringify(gallery || []),
        imageUrl,
        brochureUrl: brochureUrl || '',
        availability: availability || 'IN_STOCK',
        minPrice: minPrice ? parseFloat(minPrice) : null,
        maxPrice: maxPrice ? parseFloat(maxPrice) : null,
        priceDisplay: priceDisplay || '',
        moq: moq || '1 Unit',
        leadTime: leadTime || '5–10 Days',
        warranty: warranty || '1 Year',
        supplierName: supplierName || 'Verified Meditech Supplier',
        isVerified: isVerified !== undefined ? Boolean(isVerified) : true,
        certifications: typeof certifications === 'string' ? certifications : JSON.stringify(certifications || ["ISO 13485", "CE Certified"])
      }
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Failed to create product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
