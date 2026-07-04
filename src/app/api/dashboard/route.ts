import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const userId = session.user.id;

    // Fetch user inquiries
    const inquiries = await prisma.inquiry.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    // Fetch user saved products
    const savedProducts = await prisma.savedProduct.findMany({
      where: { userId },
      include: {
        product: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({
      success: true,
      inquiries,
      savedProducts: savedProducts.map(sp => sp.product),
      stats: {
        totalInquiries: inquiries.length,
        pendingQuotes: inquiries.filter(i => i.status === 'PENDING' && i.inquiryType === 'QUOTATION').length,
        savedCount: savedProducts.length,
        demosScheduled: inquiries.filter(i => i.status === 'DEMO_SCHEDULED').length
      }
    });
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
