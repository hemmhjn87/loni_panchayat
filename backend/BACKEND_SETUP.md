# Backend Setup Guide

## Prerequisites

- Node.js (v14 or higher) ✅
- npm or yarn ✅
- MongoDB (local or cloud)

## MongoDB Setup Options

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Visit MongoDB Atlas**: https://www.mongodb.com/atlas
2. **Create a free account** and sign up
3. **Create a new cluster**:
   - Choose "FREE" tier (M0)
   - Select your preferred cloud provider and region
   - Click "Create Cluster"
4. **Set up database access**:
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Select "Read and write to any database"
   - Click "Add User"
5. **Set up network access**:
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Click "Confirm"
6. **Get your connection string**:
   - Go back to "Database" in the left sidebar
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string

**Your connection string will look like this:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/loni-panchayat?retryWrites=true&w=majority
```

### Option 2: MongoDB Local Installation

#### Windows
1. **Download MongoDB Community Server**: https://www.mongodb.com/try/download/community
2. **Run the installer**:
   - Choose "Complete" installation
   - Install MongoDB Compass (GUI tool) if you want
   - Complete the installation
3. **Start MongoDB service**:
   - Open Command Prompt as Administrator
   - Run: `net start MongoDB`
   - Or install MongoDB as a Windows service during installation

#### macOS
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

#### Linux (Ubuntu/Debian)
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

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:
```bash
copy env.example .env
```

Edit the `.env` file with your MongoDB connection string:

**For MongoDB Atlas:**
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/loni-panchayat?retryWrites=true&w=majority
```

**For Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/loni-panchayat
```

### 3. Seed the Database
```bash
npm run seed
```

This will create:
- Admin user: `admin@loni.gov.in` / `admin123`
- Data Entry user: `dataentry@loni.gov.in` / `data123`
- Sample house registrations

### 4. Start the Server
```bash
npm start
```

### 5. Verify Installation

Test the health endpoint:
```bash
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "Loni Panchayat Tax Management System API",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

## Default Login Credentials

After seeding the database:

- **Admin**: `admin@loni.gov.in` / `admin123`
- **Data Entry**: `dataentry@loni.gov.in` / `data123`

## Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running**:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl status mongod
   ```

2. **Test MongoDB connection**:
   ```bash
   # Windows
   "C:\Program Files\MongoDB\Server\6.0\bin\mongosh.exe"
   
   # macOS/Linux
   mongosh
   ```

3. **Check connection string format**:
   - Make sure username and password are URL-encoded
   - Verify the cluster name is correct
   - Ensure IP whitelist includes your IP

### Server Won't Start

1. **Check port availability**:
   ```bash
   netstat -ano | findstr :3001
   ```

2. **Check Node.js version**:
   ```bash
   node --version
   ```

3. **Check dependencies**:
   ```bash
   npm install
   ```

### Database Seeding Issues

1. **Clear existing data**:
   ```bash
   # Connect to MongoDB and clear collections
   mongosh
   use loni-panchayat
   db.users.deleteMany({})
   db.houses.deleteMany({})
   ```

2. **Re-run seeding**:
   ```bash
   npm run seed
   ```

## Security Considerations

1. **Change default passwords** after first login
2. **Use strong JWT_SECRET** in production
3. **Restrict MongoDB network access** in production
4. **Enable MongoDB authentication** for production
5. **Use HTTPS** in production

## Production Deployment

1. **Set NODE_ENV=production**
2. **Use environment-specific MongoDB URI**
3. **Configure proper CORS settings**
4. **Set up proper logging**
5. **Use PM2 or similar process manager**
6. **Set up monitoring and backups**

## Support

If you encounter issues:

1. Check the MongoDB logs
2. Verify environment variables
3. Test database connection manually
4. Check server logs for error messages
5. Ensure all dependencies are installed

For MongoDB Atlas specific issues, refer to the [MongoDB Atlas documentation](https://docs.atlas.mongodb.com/).
