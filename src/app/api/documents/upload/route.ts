import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { DocumentStatus, DocumentType } from '@prisma/client';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 });
    }

    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be less than 2MB' }, { status: 400 });
    }

    const pocName = formData.get('pocName') as string;
    const partyName = formData.get('partyName') as string;
    const signInDate = formData.get('signInDate') as string;
    const expiryDate = formData.get('expiryDate') as string;
    const status = formData.get('status') as DocumentStatus;
    const documentType = formData.get('documentType') as DocumentType;
    const notes = formData.get('notes') as string;

    if (!pocName || !partyName || !signInDate || !expiryDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), 'uploads');
    try {
      await mkdir(uploadsDir, { recursive: true });
    } catch (error) {
      // Directory might already exist
    }

    const fileExtension = path.extname(file.name);
    const uniqueFilename = `${uuidv4()}${fileExtension}`;
    const filePath = path.join(uploadsDir, uniqueFilename);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    await writeFile(filePath, buffer);

    const document = await db.document.create({
      data: {
        filename: uniqueFilename,
        originalName: file.name,
        filePath: filePath,
        fileSize: file.size,
        mimeType: file.type,
        uploadedBy: session.user.id
      }
    });

    await db.documentMetadata.create({
      data: {
        documentId: document.id,
        pocName,
        partyName,
        signInDate: new Date(signInDate),
        expiryDate: new Date(expiryDate),
        status,
        documentType,
        notes: notes || null
      }
    });

    await db.activityLog.create({
      data: {
        userId: session.user.id,
        action: 'DOCUMENT_UPLOADED',
        details: `Document "${file.name}" uploaded for ${partyName}`,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown'
      }
    });

    return NextResponse.json({
      message: 'Document uploaded successfully',
      document: {
        id: document.id,
        filename: document.originalName,
        pocName,
        partyName,
        status,
        documentType
      }
    });

  } catch (error) {
    console.error('Document upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}