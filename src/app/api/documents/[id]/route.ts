import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const document = await db.document.findUnique({
      where: {
        id: params.id
      },
      include: {
        metadata: true,
        uploader: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      }
    });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    const formattedDocument = {
      id: document.id,
      filename: document.filename,
      originalName: document.originalName,
      fileSize: document.fileSize,
      mimeType: document.mimeType,
      createdAt: document.createdAt.toISOString(),
      updatedAt: document.updatedAt.toISOString(),
      uploadedBy: document.uploadedBy,
      uploader: document.uploader,
      metadata: document.metadata ? {
        id: document.metadata.id,
        pocName: document.metadata.pocName,
        partyName: document.metadata.partyName,
        signInDate: document.metadata.signInDate.toISOString(),
        expiryDate: document.metadata.expiryDate.toISOString(),
        status: document.metadata.status,
        documentType: document.metadata.documentType,
        notes: document.metadata.notes
      } : null
    };

    return NextResponse.json(formattedDocument);

  } catch (error) {
    console.error('Document fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const document = await db.document.findUnique({
      where: {
        id: params.id
      },
      include: {
        metadata: true
      }
    });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    await db.documentMetadata.delete({
      where: {
        documentId: params.id
      }
    });

    await db.document.delete({
      where: {
        id: params.id
      }
    });

    await db.activityLog.create({
      data: {
        userId: session.user.id,
        action: 'DOCUMENT_DELETED',
        details: `Document "${document.originalName}" deleted`,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown'
      }
    });

    return NextResponse.json({ message: 'Document deleted successfully' });

  } catch (error) {
    console.error('Document delete error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}