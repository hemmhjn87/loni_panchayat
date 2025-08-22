# 🚀 Loni Panchayat Tax Management System - Setup Guide

## 📋 Prerequisites

Before setting up the system, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **Git** (for version control)
- **MongoDB** (optional - for production backend)

## 🏗 Project Structure

```
loni-panchayat-tax-system/
├── src/                    # Frontend React application
├── backend/               # Backend Node.js/Express server
├── public/               # Static files
├── package.json          # Frontend dependencies
├── tailwind.config.js    # TailwindCSS configuration
├── README.md            # Main documentation
└── SETUP.md             # This setup guide
```

## 🎯 Quick Start (Frontend Only)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Access the Application
Open your browser and navigate to: `http://localhost:3000`

### 4. Login Credentials
Use these test credentials to access the system:

**Admin User:**
- Email: `admin@loni.gov.in`
- Password: `password`

**Data Entry Operator:**
- Email: `dataentry@loni.gov.in`
- Password: `password`

## 🔧 Complete Setup (Frontend + Backend)

### Frontend Setup

1. **Navigate to project directory:**
   ```bash
   cd loni-panchayat-tax-system
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Start frontend development server:**
   ```bash
   npm start
   ```

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp env.example .env
   ```

4. **Configure environment variables:**
   Edit `.env` file with your specific values:
   ```env
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   JWT_SECRET=your-super-secret-jwt-key
   MONGODB_URI=mongodb://localhost:27017/loni-panchayat
   ```

5. **Start backend server:**
   ```bash
   npm run dev
   ```

## 🌐 Access Points

- **Frontend Application:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Health Check:** http://localhost:3001/api/health

## 📱 Features Available

### 🔐 Authentication
- Secure login with JWT tokens
- Role-based access control
- Session management

### 📊 Dashboard
- Real-time statistics
- Recent activity feed
- Quick action buttons

### 📝 Tax Record Management
- Add new tax records
- Upload photos and documents
- Bilingual interface (Hindi/English)
- Multiple tax types support

### 👥 User Management
- Admin dashboard
- User role management
- System-generated IDs

### 📄 Reporting
- Generate tax reports
- Export functionality
- Customizable filters

## 🛠 Development Commands

### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

### Backend
```bash
npm run dev        # Start development server with nodemon
npm start          # Start production server
```

## 🔒 Security Features

- **JWT Authentication:** Secure token-based authentication
- **Role-based Access:** Different permissions for different user types
- **Input Validation:** Form validation and sanitization
- **Rate Limiting:** API rate limiting to prevent abuse
- **CORS Protection:** Cross-origin resource sharing protection
- **Helmet Security:** Security headers middleware

## 📁 File Structure Details

### Frontend (`src/`)
```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components
│   └── TaxRecordForm/  # Tax form component
├── contexts/           # React Context providers
├── pages/              # Main page components
├── services/           # API services
├── types/              # TypeScript definitions
└── utils/              # Utility functions
```

### Backend (`backend/`)
```
backend/
├── routes/             # API route handlers
├── models/             # Database models
├── middleware/         # Custom middleware
├── utils/              # Utility functions
├── uploads/            # File upload directory
└── server.js           # Main server file
```

## 🚀 Deployment

### Frontend Deployment
1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your web server

### Backend Deployment
1. Set up environment variables for production
2. Install dependencies:
   ```bash
   npm install --production
   ```

3. Start the server:
   ```bash
   npm start
   ```

## 🔧 Configuration

### TailwindCSS
The project uses a custom TailwindCSS configuration with:
- Primary color scheme for government applications
- Hindi font support
- Custom utility classes

### Environment Variables
Key environment variables to configure:
- `JWT_SECRET`: Secret key for JWT tokens
- `MONGODB_URI`: MongoDB connection string
- `FRONTEND_URL`: Frontend application URL
- `PORT`: Server port number

## 🆘 Troubleshooting

### Common Issues

1. **Port already in use:**
   - Change the port in `.env` file
   - Kill existing processes using the port

2. **TailwindCSS not working:**
   - Ensure `@tailwindcss/postcss` is installed
   - Check PostCSS configuration

3. **API connection issues:**
   - Verify backend server is running
   - Check CORS configuration
   - Ensure correct API endpoints

4. **File upload issues:**
   - Check upload directory permissions
   - Verify file size limits
   - Ensure proper file types

## 📞 Support

For technical support or questions:
- **Email:** support@loni.gov.in
- **Documentation:** Check README.md for detailed information

## 🔄 Updates

To update the system:
1. Pull latest changes from repository
2. Install new dependencies: `npm install`
3. Restart development servers
4. Test functionality

---

**Developed for Loni Gram Panchayat, Zila Burhanpur, Janpad Burhanpur**
