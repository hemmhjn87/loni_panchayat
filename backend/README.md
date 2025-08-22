# Loni Panchayat Tax Management System - Backend

A comprehensive Node.js + Express + MongoDB backend API for the Loni Panchayat Tax Management System.

## 🚀 Features

- **JWT Authentication** - Secure user authentication with role-based access
- **User Management** - Admin and Data Entry Operator roles with full CRUD operations
- **House Registration** - Complete house registration with tax details and photo uploads
- **Tax Management** - Land tax, lighting tax, water tax, and other taxes
- **Payment Tracking** - Payment status, methods, and receipt management
- **Reporting System** - Comprehensive reports with filtering and analytics
- **File Upload** - Photo uploads for house registrations
- **Security** - Rate limiting, input validation, and error handling
- **Aadhaar Integration** - Secure Aadhaar number handling with encryption

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **multer** - File uploads
- **helmet** - Security middleware
- **express-rate-limit** - Rate limiting

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   MONGODB_URI=mongodb://localhost:27017/loni-panchayat
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=24h
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=uploads
   BCRYPT_ROUNDS=12
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```

5. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📊 Database Schema

### Users Collection
```javascript
{
  systemId: String,        // Auto-generated system ID
  aadhaarId: String,       // Auto-generated Aadhaar ID
  name: String,            // User's full name
  email: String,           // Unique email
  phone: String,           // Phone number
  aadhaarNumber: String,   // Encrypted Aadhaar (XXXX-XXXX-XXXX)
  address: String,         // Full address
  role: String,            // 'admin' or 'data_entry'
  password: String,        // Hashed password
  isActive: Boolean,       // Account status
  lastLogin: Date,         // Last login timestamp
  loginAttempts: Number,   // Failed login attempts
  lockUntil: Date,         // Account lock timestamp
  createdAt: Date,
  updatedAt: Date
}
```

### Houses Collection
```javascript
{
  systemId: String,        // Auto-generated system ID
  aadhaarId: String,       // Auto-generated Aadhaar ID
  houseNumber: String,     // House number
  year: Number,            // Tax year
  ownerName: String,       // Owner's name
  aadhaarNumber: String,   // Encrypted Aadhaar
  address: String,         // Property address
  landTax: Number,         // Land tax amount
  lightingTax: Number,     // Lighting tax amount
  waterTax: Number,        // Water tax amount
  otherTaxes: Number,      // Other taxes amount
  totalAmount: Number,     // Auto-calculated total
  isPaid: Boolean,         // Payment status
  paymentDate: Date,       // Payment date
  paymentMethod: String,   // 'cash', 'online', 'cheque', 'other'
  paymentReceipt: String,  // Receipt number
  photos: Array,           // Uploaded photos
  createdBy: ObjectId,     // Reference to User
  updatedBy: ObjectId,     // Reference to User
  status: String,          // 'active', 'inactive', 'pending'
  remarks: String,         // Additional notes
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication

All API endpoints (except login) require JWT authentication.

**Login:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@loni.gov.in",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "systemId": "USER123456",
    "name": "Admin User",
    "email": "admin@loni.gov.in",
    "role": "admin"
  }
}
```

**Using the token:**
```bash
Authorization: Bearer <your-jwt-token>
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/refresh-token` - Refresh JWT token

### User Management (Admin Only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/:id/toggle-status` - Toggle user status

### House Registration
- `GET /api/tax-records` - Get all house registrations
- `POST /api/tax-records` - Register new house
- `GET /api/tax-records/:id` - Get house by ID
- `PUT /api/tax-records/:id` - Update house registration
- `DELETE /api/tax-records/:id` - Delete house registration
- `POST /api/tax-records/:id/mark-paid` - Mark house as paid
- `GET /api/tax-records/search/aadhaar/:aadhaar` - Search by Aadhaar
- `GET /api/tax-records/dashboard/stats` - Get dashboard statistics

### Reports
- `GET /api/reports/summary` - Get summary statistics
- `GET /api/reports/detailed` - Get detailed report
- `GET /api/reports/yearly` - Get yearly collection report
- `GET /api/reports/monthly` - Get monthly collection report
- `GET /api/reports/export` - Export report data
- `GET /api/reports/analytics` - Get analytics data

## 🔑 Default Credentials

After running the seed script:

**Admin User:**
- Email: `admin@loni.gov.in`
- Password: `admin123`

**Data Entry Operator:**
- Email: `dataentry@loni.gov.in`
- Password: `data123`

## 📁 File Upload

The system supports photo uploads for house registrations:

- **Supported formats:** JPEG, PNG, GIF
- **Maximum file size:** 5MB per file
- **Maximum files:** 10 per registration
- **Storage:** Local filesystem (`uploads/houses/`)

**Example upload:**
```bash
POST /api/tax-records
Content-Type: multipart/form-data

{
  "houseNumber": "A-123",
  "year": "2024",
  "ownerName": "राम कुमार शर्मा",
  "aadhaarNumber": "1234-5678-9012",
  "address": "मुख्य मार्ग, लोनी",
  "landTax": "5000",
  "lightingTax": "1200",
  "waterTax": "800",
  "otherTaxes": "300",
  "photos": [file1, file2, ...]
}
```

## 🔍 Search and Filtering

Most endpoints support search and filtering:

**House registrations:**
```bash
GET /api/tax-records?search=ram&year=2024&isPaid=true&page=1&limit=10
```

**Users:**
```bash
GET /api/users?search=admin&role=admin&page=1&limit=10
```

## 📊 Reports and Analytics

**Summary Report:**
```bash
GET /api/reports/summary?year=2024&isPaid=true
```

**Detailed Report:**
```bash
GET /api/reports/detailed?year=2024&startDate=2024-01-01&endDate=2024-12-31
```

**Analytics:**
```bash
GET /api/reports/analytics?year=2024
```

## 🛡️ Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt with 12 rounds
- **Rate Limiting** - 100 requests per 15 minutes per IP
- **Input Validation** - Comprehensive validation for all inputs
- **File Upload Security** - File type and size restrictions
- **CORS Protection** - Configured for frontend domain
- **Helmet Security** - Various HTTP security headers
- **Account Locking** - Automatic lock after 5 failed login attempts

## 🚨 Error Handling

The API provides comprehensive error handling:

```json
{
  "error": "Error type",
  "message": "Human-readable error message"
}
```

**Common error types:**
- `ValidationError` - Input validation failed
- `AuthenticationError` - Invalid or missing token
- `AuthorizationError` - Insufficient permissions
- `NotFoundError` - Resource not found
- `DuplicateError` - Duplicate entry
- `FileUploadError` - File upload issues

## 🧪 Testing

**Health Check:**
```bash
GET /api/health
```

**API Documentation:**
```bash
GET /api
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `NODE_ENV` | Environment | `development` |
| `FRONTEND_URL` | Frontend URL | `http://localhost:3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/loni-panchayat` |
| `JWT_SECRET` | JWT secret key | Required |
| `JWT_EXPIRES_IN` | JWT expiration | `24h` |
| `MAX_FILE_SIZE` | Max file size (bytes) | `5242880` (5MB) |
| `UPLOAD_PATH` | Upload directory | `uploads` |
| `BCRYPT_ROUNDS` | Password hashing rounds | `12` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | `900000` (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` |

## 🚀 Deployment

1. **Set environment variables**
2. **Install dependencies:** `npm install --production`
3. **Seed database:** `npm run seed`
4. **Start server:** `npm start`

**For production:**
- Use PM2 or similar process manager
- Set up MongoDB Atlas or production MongoDB
- Configure proper CORS origins
- Use strong JWT secret
- Set up SSL/TLS
- Configure proper logging

## 📞 Support

For support and questions:
- Check the API documentation at `/api`
- Review error messages in server logs
- Ensure all environment variables are set correctly
- Verify MongoDB connection

## 📄 License

This project is licensed under the ISC License.
