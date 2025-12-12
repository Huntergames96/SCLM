# SDMS - Smart Document Management System

A comprehensive Contract Lifecycle Management (CLM) system designed specifically for Indian SMEs and freelancers.

## Features

### 🔐 Authentication & Security
- User registration and login with secure password hashing
- Role-based access control (Admin/Viewer roles)
- Session management with 30-minute timeout
- Password validation (minimum 8 characters, letter + number required)

### 📄 Document Management
- PDF upload with 2MB size limit
- Automatic metadata extraction from filenames
- Document preview using iframe
- Download functionality
- File validation (PDF only)

### 📊 Dashboard & Analytics
- Real-time document statistics
- Expiry tracking with color-coded alerts
- Document distribution by type
- Recent activity logs
- Responsive design for mobile and desktop

### 🔍 Search & Filtering
- Search by filename, POC name, or party name
- Filter by status (Active, Expired, Renewed, Terminated)
- Filter by document type (NDA, Service, Vendor, Other)
- Sort by any column
- Client-side filtering for fast performance

### 📅 Expiry Management
- Automatic expiry detection
- Color-coded alerts:
  - 🟢 Green: More than 30 days
  - 🟡 Yellow: 7-30 days
  - 🔴 Red: Less than 7 days or expired
- Visual indicators throughout the interface

### 👥 User Management
- User profile management
- Password change functionality
- Activity logging for audit trails
- First user automatically becomes admin

## Technology Stack

- **Frontend**: Next.js 15 with TypeScript
- **Backend**: Next.js API routes
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS with shadcn/ui components
- **File Storage**: Local filesystem

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sdms
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Initialize the database:
```bash
npm run db:push
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:3000`

### Environment Variables

```env
DATABASE_URL=file:./dev.db
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

## Usage

### First-Time Setup
1. Navigate to `http://localhost:3000`
2. Click "Sign Up" to create the first account
3. The first user automatically becomes an admin
4. Sign in with your credentials

### Adding Documents
1. Click "Upload Document" from the dashboard
2. Select a PDF file (max 2MB)
3. Fill in required metadata:
   - POC Name (Point of Contact)
   - Party Name
   - Sign-in Date
   - Expiry Date
   - Status
   - Document Type
4. Click "Upload Document"

### Managing Documents
- **View**: Click the eye icon to see document details and preview
- **Download**: Click the download icon to save the PDF
- **Edit**: Admins can edit document metadata
- **Delete**: Admins can delete documents (with confirmation)

### User Roles
- **Admin**: Full access to all features, can manage users and delete documents
- **Viewer**: Read-only access, can upload and view documents

## File Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── dashboard/     # Dashboard statistics
│   │   ├── documents/     # Document management
│   │   └── user/          # User management
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main dashboard
│   ├── documents/         # Document pages
│   └── settings/          # User settings
├── components/            # React components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility libraries
│   ├── auth.ts           # Authentication configuration
│   └── db.ts             # Database client
└── prisma/               # Database schema
    └── schema.prisma     # Prisma schema definition
```

## Database Schema

The system uses SQLite with the following main tables:

- **users**: User accounts with roles
- **documents**: File information and metadata
- **document_metadata**: Contract details and expiry information
- **activity_logs**: Audit trail for all actions

## Security Features

- Password hashing with bcrypt (12 rounds)
- Session-based authentication
- Input validation and sanitization
- File type validation (PDF only)
- Role-based access control
- Activity logging for audit trails

## Deployment

### Production Deployment

1. Set production environment variables
2. Build the application:
```bash
npm run build
```

3. Start the production server:
```bash
npm start
```

### Docker Deployment (Optional)

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**SDMS** - Smart Document Management System
Built with ❤️ for Indian SMEs and freelancers