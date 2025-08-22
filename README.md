# Loni Panchayat Tax Management System

A comprehensive web application for managing tax collection and administration for Loni Gram Panchayat, Zila Burhanpur, Janpad Burhanpur. This system facilitates efficient and transparent tax collection with support for both administrative users and data entry operators.

## 🏗 Tech Stack

- **Frontend**: React 19 + TypeScript + TailwindCSS
- **UI Components**: Headless UI + Heroicons
- **Form Handling**: React Hook Form + Yup validation
- **File Upload**: React Dropzone
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Internationalization**: Bilingual support (Hindi/English)

## 📌 Features

### 🔐 Authentication System
- Secure login with JWT tokens
- Role-based access control (Admin, Data Entry, Tax Collector, Viewer)
- User session management
- Password visibility toggle

### 👥 User Management
- Admin dashboard with full system access
- User role management (Admin, Data Entry Operator, Tax Collector, Viewer)
- System-generated IDs and encrypted Aadhaar numbers
- User activity monitoring

### 📊 Tax Record Management
- Comprehensive tax form with bilingual support
- Support for multiple tax types:
  - Property Tax (संपत्ति कर)
  - Business Tax (व्यवसाय कर)
  - Land Tax (भूमि कर)
  - Water Tax (जल कर)
  - Lighting Tax (प्रकाश कर)
  - Other Taxes (अन्य कर)
- Photo upload functionality for tax records
- Payment status tracking

### 📈 Dashboard & Analytics
- Real-time statistics and metrics
- Monthly collection trends
- Recent activity feed
- Quick action buttons

### 🔍 Search & Filter
- Advanced search functionality
- Filter by tax type, year, payment status
- User-friendly navigation

### 📄 Reporting
- Generate comprehensive tax reports
- Export to PDF and Excel formats
- Customizable date ranges and filters

### 🌐 Bilingual Interface
- Complete Hindi and English language support
- Toggle between languages seamlessly
- Localized form labels and messages

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd loni-panchayat-tax-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Default Login Credentials

For testing purposes, use these credentials:

**Admin User:**
- Email: `admin@loni.gov.in`
- Password: `password`

**Data Entry Operator:**
- Email: `dataentry@loni.gov.in`
- Password: `password`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components (Sidebar, Header, etc.)
│   └── TaxRecordForm/  # Tax record form component
├── contexts/           # React Context providers
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── Login.tsx       # Login page
│   └── Dashboard.tsx   # Dashboard page
├── services/           # API services and utilities
│   └── api.ts         # Mock API service
├── types/              # TypeScript type definitions
│   └── index.ts       # Main type definitions
├── utils/              # Utility functions
└── App.tsx            # Main application component
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface using TailwindCSS
- **Responsive Layout**: Mobile-friendly design for field staff
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Loading States**: Smooth loading indicators and transitions
- **Error Handling**: User-friendly error messages and validation

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_ENVIRONMENT=development
```

### TailwindCSS Configuration
The project uses a custom TailwindCSS configuration with:
- Primary color scheme optimized for government applications
- Hindi font support (Noto Sans Devanagari)
- Custom form components and utilities

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- Desktop computers (1024px+)
- Tablets (768px - 1023px)
- Mobile phones (320px - 767px)

## 🔒 Security Features

- JWT-based authentication
- Encrypted Aadhaar number storage
- Role-based access control
- Secure file upload handling
- Input validation and sanitization

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Production
1. Build the application: `npm run build`
2. Upload the `build` folder to your web server
3. Configure your web server to serve the React app
4. Set up environment variables for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is developed for Loni Gram Panchayat and is intended for official government use.

## 🆘 Support

For technical support or questions, please contact:
- **Email**: support@loni.gov.in
- **Phone**: [Contact Number]

## 🔄 Future Enhancements

- Integration with Panchayat Darpan Portal
- Real-time notifications
- Advanced analytics and reporting
- Mobile app development
- Payment gateway integration
- SMS/Email notifications

---

**Developed for Loni Gram Panchayat, Zila Burhanpur, Janpad Burhanpur**
