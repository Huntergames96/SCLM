import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const documents = await db.document.findMany({
      include: {
        metadata: true,
        uploader: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    const formattedDocuments = documents.map(doc => ({
      id: doc.id,
      filename: doc.filename,
      originalName: doc.originalName,
      fileSize: doc.fileSize,
      mimeType: doc.mimeType,
      createdAt: doc.createdAt.toISOString(),
      updatedAt: doc.updatedAt.toISOString(),
      uploadedBy: doc.uploadedBy,
      uploader: doc.uploader,
      metadata: doc.metadata ? {
        id: doc.metadata.id,
        pocName: doc.metadata.pocName,
        partyName: doc.metadata.partyName,
        signInDate: doc.metadata.signInDate.toISOString(),
        expiryDate: doc.metadata.expiryDate.toISOString(),
        status: doc.metadata.status,
        documentType: doc.metadata.documentType,
        notes: doc.metadata.notes
      } : null
    }));

    return NextResponse.json(formattedDocuments);

  } catch (error) {
    console.error('Documents fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}