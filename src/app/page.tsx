import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Shield, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "SDMS - Smart Document Management System",
  description: "Contract Lifecycle Management System for Indian SMEs and freelancers",
  keywords: ["SDMS", "Document Management", "Contract Management", "CLM", "SME", "India"],
  authors: [{ name: "SDMS Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "SDMS - Smart Document Management System",
    description: "Contract Lifecycle Management for Indian SMEs and freelancers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SDMS - Smart Document Management System",
    description: "Contract Lifecycle Management for Indian SMEs and freelancers",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            SDMS
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Smart Document Management System for Indian SMEs and Freelancers
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/auth/signin">
              <Button size="lg">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="outline" size="lg">Sign Up</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <FileText className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Document Management</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Upload, organize, and track all your contracts and agreements in one place
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="w-8 h-8 text-green-600 mb-2" />
              <CardTitle>Secure Storage</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Bank-level security with role-based access control and encrypted storage
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Clock className="w-8 h-8 text-yellow-600 mb-2" />
              <CardTitle>Expiry Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Never miss a renewal with automated expiry alerts and smart notifications
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-8 h-8 text-purple-600 mb-2" />
              <CardTitle>Team Collaboration</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Collaborate with your team using role-based permissions and activity tracking
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">PDF Upload & Preview</h3>
              <p className="text-gray-600">
                Upload PDF documents up to 2MB with instant preview capabilities
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Expiry Alerts</h3>
              <p className="text-gray-600">
                Color-coded alerts for contracts expiring in 7, 30, or more days
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Role-Based Access</h3>
              <p className="text-gray-600">
                Admin and Viewer roles with appropriate permissions for your team
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to get started?</CardTitle>
              <CardDescription>
                Join hundreds of Indian SMEs and freelancers managing their contracts efficiently
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/auth/signup">
                <Button size="lg" className="w-full md:w-auto">
                  Create Your Free Account
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}