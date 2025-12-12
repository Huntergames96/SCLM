'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Download, Edit, Trash2, FileText, Calendar, User, Building, AlertTriangle } from 'lucide-react';

interface DocumentDetail {
  id: string;
  filename: string;
  originalName: string;
  fileSize: number;
  createdAt: string;
  metadata: {
    pocName: string;
    partyName: string;
    signInDate: string;
    expiryDate: string;
    status: string;
    documentType: string;
    notes?: string;
  };
  uploader: {
    name?: string;
    email: string;
  };
}

export default function DocumentDetailPage({ params }: { params: { id: string } }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [document, setDocument] = useState<DocumentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  useEffect(() => {
    if (session && params.id) {
      fetchDocument();
    }
  }, [session, params.id]);

  const fetchDocument = async () => {
    try {
      const response = await fetch(`/api/documents/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setDocument(data);
      } else {
        setError('Document not found');
      }
    } catch (error) {
      setError('Failed to fetch document');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    window.open(`/api/documents/${params.id}/download`, '_blank');
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this document? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/documents/${params.id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          router.push('/documents');
        } else {
          alert('Failed to delete document');
        }
      } catch (error) {
        alert('An error occurred while deleting the document');
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-800';
      case 'EXPIRED':
        return 'bg-red-100 text-red-800';
      case 'RENEWED':
        return 'bg-blue-100 text-blue-800';
      case 'TERMINATED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getExpiryStatus = (expiryDate: string) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) {
      return { color: 'text-red-600', text: 'Expired', icon: AlertTriangle };
    } else if (daysUntilExpiry <= 7) {
      return { color: 'text-red-600', text: `${daysUntilExpiry} days`, icon: AlertTriangle };
    } else if (daysUntilExpiry <= 30) {
      return { color: 'text-yellow-600', text: `${daysUntilExpiry} days`, icon: AlertTriangle };
    } else {
      return { color: 'text-green-600', text: `${daysUntilExpiry} days`, icon: Calendar };
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-red-600">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={() => router.push('/documents')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Documents
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!document) {
    return null;
  }

  const expiryStatus = getExpiryStatus(document.metadata.expiryDate);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => router.push('/documents')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Document Details</h1>
                <p className="text-gray-600">{document.originalName}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              {session.user.role === 'ADMIN' && (
                <>
                  <Button 
                    variant="outline"
                    onClick={() => router.push(`/documents/${document.id}/edit`)}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button 
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    onClick={handleDelete}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Document Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">File Name</label>
                    <p className="text-gray-900">{document.originalName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">File Size</label>
                    <p className="text-gray-900">{(document.fileSize / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Upload Date</label>
                    <p className="text-gray-900">{new Date(document.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Uploaded By</label>
                    <p className="text-gray-900">{document.uploader.name || document.uploader.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>PDF Preview</CardTitle>
                <CardDescription>
                  Preview of the document content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                  <iframe
                    src={`/api/documents/${document.id}/preview`}
                    className="w-full h-full rounded-lg"
                    title="PDF Preview"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contract Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    POC Name
                  </label>
                  <p className="text-gray-900">{document.metadata.pocName}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    Party Name
                  </label>
                  <p className="text-gray-900">{document.metadata.partyName}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Sign-in Date
                  </label>
                  <p className="text-gray-900">{new Date(document.metadata.signInDate).toLocaleDateString()}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center">
                    {expiryStatus.icon && <expiryStatus.icon className="w-4 h-4 mr-1" />}
                    Expiry Date
                  </label>
                  <p className="text-gray-900">{new Date(document.metadata.expiryDate).toLocaleDateString()}</p>
                  <p className={`text-sm ${expiryStatus.color}`}>{expiryStatus.text}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(document.metadata.status)}>
                      {document.metadata.status}
                    </Badge>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Document Type</label>
                  <div className="mt-1">
                    <Badge variant="outline">
                      {document.metadata.documentType}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {document.metadata.notes && (
              <Card>
                <CardHeader>
                  <CardTitle>Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 whitespace-pre-wrap">{document.metadata.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}