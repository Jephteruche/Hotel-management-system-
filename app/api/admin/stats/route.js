import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { headers } from 'next/headers';

export async function GET() {
  try {
    const headersList = await headers();
    const role = headersList.get('x-user-role');
    if (!['ADMIN', 'MANAGER', 'RECEPTIONIST'].includes(role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const [totalBookings, activeGuests, availableRooms, totalRooms, todayRevenue] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: 'CHECKED_IN' } }),
      prisma.room.count({ where: { status: 'AVAILABLE' } }),
      prisma.room.count(),
      prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: 'COMPLETED',
          createdAt: {
            gte: new Date(new Date().setHours(0,0,0,0))
          }
        }
      })
    ]);

    const recentBookings = await prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        guest: true,
        user: true,
        room: true
      }
    });

    return NextResponse.json({
      totalBookings,
      activeGuests,
      availableRooms,
      totalRooms,
      todayRevenue: todayRevenue._sum.amount || 0,
      recentBookings: recentBookings.map(b => ({
        id: `BK-${b.id}`,
        guest: b.guest?.name || b.user?.name || 'Unknown',
        room: b.room.number,
        type: b.room.type,
        checkIn: b.checkInDate.toISOString().split('T')[0],
        checkOut: b.checkOutDate.toISOString().split('T')[0],
        status: b.status,
        amount: `$${b.totalAmount}`
      }))
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
