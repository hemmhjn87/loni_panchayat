# 🚀 Backend Setup Guide - Loni Panchayat Tax Management System

## 📋 Prerequisites

Before setting up the backend, ensure you have:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** (local or cloud) - [Download here](https://www.mongodb.com/try/download/community)
3. **Git** (for cloning the repository)

## 🔧 Step-by-Step Setup

### 1. MongoDB Setup

#### Option A: Local MongoDB Installation

**Windows:**
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the setup wizard
3. MongoDB will be installed as a service and start automatically
4. Default connection: `mongodb://localhost:27017`

**macOS:**
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

**Linux (Ubuntu):**
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Update the `MONGODB_URI` in your `.env` file

### 2. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   ```bash
   # Copy environment template
   cp env.example .env
   ```

4. **Edit `.env` file:**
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

5. **Seed the database:**
   ```bash
   npm run seed
   ```

6. **Start the server:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

## 🔍 Verification

### 1. Check MongoDB Connection

**Test MongoDB locally:**
```bash
# Connect to MongoDB shell
mongosh

# Or for older versions
mongo
```

**Expected output:**
```
Current Mongosh Log ID: ...
Connecting to:          mongodb://127.0.0.1:27017/
Using MongoDB:          x.x.x
...
```

### 2. Test Backend API

**Health Check:**
```bash
curl http://localhost:3001/api/health
```

**Expected response:**
```json
{
  "status": "OK",
  "message": "Loni Panchayat Tax Management System API",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development",
  "version": "1.0.0"
}
```

**API Documentation:**
```bash
curl http://localhost:3001/api
```

### 3. Test Authentication

**Login Test:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@loni.gov.in",
    "password": "admin123"
  }'
```

**Expected response:**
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

## 🔑 Default Credentials

After running the seed script, you can login with:

**Admin User:**
- Email: `admin@loni.gov.in`
- Password: `admin123`

**Data Entry Operator:**
- Email: `dataentry@loni.gov.in`
- Password: `data123`

## 🛠️ Troubleshooting

### Common Issues

1. **MongoDB Connection Error:**
   ```
   Error: connect ECONNREFUSED 127.0.0.1:27017
   ```
   
   **Solution:**
   - Ensure MongoDB is running
   - Check if MongoDB service is started
   - Verify connection string in `.env`

2. **Port Already in Use:**
   ```
   Error: listen EADDRINUSE :::3001
   ```
   
   **Solution:**
   - Change PORT in `.env` file
   - Kill process using port 3001
   - Use different port

3. **JWT Secret Missing:**
   ```
   Error: JWT_SECRET is required
   ```
   
   **Solution:**
   - Set JWT_SECRET in `.env` file
   - Use a strong, unique secret key

4. **File Upload Errors:**
   ```
   Error: ENOENT: no such file or directory 'uploads/houses'
   ```
   
   **Solution:**
   - Create uploads directory: `mkdir uploads`
   - Ensure write permissions

### MongoDB Troubleshooting

**Check MongoDB Status:**
```bash
# Windows
sc query MongoDB

# macOS
brew services list | grep mongodb

# Linux
sudo systemctl status mongod
```

**Start MongoDB:**
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb/brew/mongodb-community

# Linux
sudo systemctl start mongod
```

**Reset MongoDB:**
```bash
# Stop MongoDB
sudo systemctl stop mongod

# Clear data (optional - will delete all data)
sudo rm -rf /var/lib/mongodb/*

# Start MongoDB
sudo systemctl start mongod
```

## 📊 Database Management

### View Database
```bash
# Connect to MongoDB shell
mongosh

# Switch to database
use loni-panchayat

# View collections
show collections

# View users
db.users.find()

# View houses
db.houses.find()
```

### Reset Database
```bash
# Run seed script again
npm run seed
```

### Backup Database
```bash
# Create backup
mongodump --db loni-panchayat --out ./backup

# Restore backup
mongorestore --db loni-panchayat ./backup/loni-panchayat
```

## 🔒 Security Considerations

1. **JWT Secret:**
   - Use a strong, unique secret key
   - Change in production
   - Keep secret and secure

2. **MongoDB Security:**
   - Enable authentication in production
   - Use MongoDB Atlas for cloud hosting
   - Configure network access properly

3. **Environment Variables:**
   - Never commit `.env` files
   - Use different values for development/production
   - Rotate secrets regularly

## 🚀 Production Deployment

1. **Set production environment variables**
2. **Use PM2 for process management:**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "loni-panchayat-api"
   pm2 startup
   pm2 save
   ```

3. **Set up reverse proxy (nginx)**
4. **Configure SSL/TLS**
5. **Set up monitoring and logging**
6. **Regular backups**

## 📞 Support

If you encounter issues:

1. Check the server logs
2. Verify MongoDB connection
3. Ensure all environment variables are set
4. Check file permissions
5. Review the API documentation at `/api`

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
- [JWT Documentation](https://jwt.io/)
- [Node.js Documentation](https://nodejs.org/docs/)

---

**🎉 Congratulations!** Your backend is now ready to serve the Loni Panchayat Tax Management System.
