import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail, getCustomerConfirmationTemplate, getAdminNotificationTemplate } from '@/lib/email';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();
    const {
      customerName,
      email,
      hospital,
      phone,
      message,
      productId,
      inquiryType,
      quantity,
      location,
      procurementTimeline,
      budget,
      itemsJson
    } = body;

    // Basic validation
    if (!customerName || !email || !phone || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        customerName,
        email,
        hospital: hospital || 'Not provided',
        phone,
        message,
        productId: productId || null,
        inquiryType: inquiryType || 'GENERAL',
        userId: session?.user?.id || null,
        quantity: quantity ? parseInt(quantity.toString()) : 1,
        location: location || null,
        procurementTimeline: procurementTimeline || null,
        budget: budget || null,
        itemsJson: typeof itemsJson === 'string' ? itemsJson : JSON.stringify(itemsJson || [])
      }
    });

    // Dispatch emails asynchronously so it doesn't block the UI response
    Promise.all([
      sendEmail({
        to: process.env.NOTIFICATION_EMAIL || process.env.ADMIN_EMAIL || 'admin@meditechhub.com',
        subject: `New Inquiry [${inquiry.inquiryType}]: ${inquiry.customerName}`,
        html: getAdminNotificationTemplate(inquiry)
      }),
      sendEmail({
        to: email,
        subject: `Inquiry Received - Meditech HUB`,
        html: getCustomerConfirmationTemplate(customerName, inquiry.inquiryType)
      })
    ]).catch(err => console.error("Background email dispatch failed:", err));

    return NextResponse.json({ success: true, inquiry }, { status: 201 });
  } catch (error) {
    console.error('Failed to submit inquiry:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
