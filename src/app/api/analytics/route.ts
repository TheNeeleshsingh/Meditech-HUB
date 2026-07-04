import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const products = await prisma.product.findMany();
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'asc' }
    });

    // Calculate Monthly Trends for Recharts
    const monthlyTrends: Record<string, number> = {};
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    inquiries.forEach(inq => {
      const date = new Date(inq.createdAt);
      const monthLabel = months[date.getMonth()];
      monthlyTrends[monthLabel] = (monthlyTrends[monthLabel] || 0) + 1;
    });

    const trendData = Object.keys(monthlyTrends).map(key => ({
      name: key,
      inquiries: monthlyTrends[key]
    }));

    // Calculate Category Popularity
    const catMap: Record<string, number> = {};
    products.forEach(p => {
      catMap[p.category] = (catMap[p.category] || 0) + 1;
    });
    
    const categoryData = Object.keys(catMap).map(key => ({
      name: key,
      value: catMap[key]
    }));

    return NextResponse.json({
      success: true,
      trendData: trendData.length > 0 ? trendData : [{ name: 'Current', inquiries: inquiries.length }],
      categoryData,
      totalInquiries: inquiries.length,
      pendingInquiries: inquiries.filter(i => i.status === 'PENDING').length,
      totalProducts: products.length
    });
  } catch (error) {
    console.error('Failed to fetch analytics:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
