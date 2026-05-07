import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function generateOrderId() {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `RS${randomNum}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, quantity, message } = body;

    if (!name || !phone || !email || !service || !quantity) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const orderId = generateOrderId();
    
    // Simple price calculation (mock)
    const amount = parseInt(quantity) * 50; 

    const order = await prisma.order.create({
      data: {
        orderId,
        name,
        phone,
        email,
        service,
        quantity: parseInt(quantity),
        message,
        amount,
        status: 'Order Received',
        isPaid: false
      }
    });

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error) {
    console.error('Order Creation Error:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('orderId');

    if (orderId) {
      const order = await prisma.order.findUnique({
        where: { orderId }
      });
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }
      return NextResponse.json({ order }, { status: 200 });
    }

    // If no orderId, return all orders (for admin)
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ orders }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}
