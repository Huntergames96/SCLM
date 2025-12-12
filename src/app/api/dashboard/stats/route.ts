import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { DocumentStatus, DocumentType } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    const totalDocuments = await db.document.count();

    const documentsByType = await db.documentMetadata.groupBy({
      by: ['documentType'],
      _count: {
        id: true
      }
    });

    const activeCount = await db.documentMetadata.count({
      where: {
        status: DocumentStatus.ACTIVE
      }
    });

    const expiringSoonCount = await db.documentMetadata.count({
      where: {
        status: DocumentStatus.ACTIVE,
        expiryDate: {
          lte: thirtyDaysFromNow,
          gte: now
        }
      }
    });

    const expiredCount = await db.documentMetadata.count({
      where: {
        OR: [
          {
            status: DocumentStatus.EXPIRED
          },
          {
            status: DocumentStatus.ACTIVE,
            expiryDate: {
              lt: now
            }
          }
        ]
      }
    });

    const recentActivity = await db.activityLog.findMany({
      take: 10,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        user: {
          select: {
            email: true,
            name: true
          }
        }
      }
    });

    const documentsByTypeFormatted = documentsByType.reduce((acc, item) => {
      acc[item.documentType.toLowerCase()] = item._count.id;
      return acc;
    }, {} as Record<string, number>);

    const stats = {
      totalDocuments,
      active: activeCount,
      expiringSoon: expiringSoonCount,
      expired: expiredCount,
      documentsByType: documentsByTypeFormatted,
      recentActivity: recentActivity.map(log => ({
        id: log.id,
        action: log.action,
        details: log.details,
        createdAt: log.createdAt.toISOString()
      }))
    };

    return NextResponse.json(stats);

  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}