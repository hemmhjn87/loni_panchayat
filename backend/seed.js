const mongoose = require('mongoose');
const User = require('./models/User');
const House = require('./models/House');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/loni-panchayat', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await House.deleteMany({});

    console.log('🗑️ Cleared existing data');

    // Create default admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@loni.gov.in',
      phone: '9876543210',
      aadhaarNumber: '1234-5678-9012',
      address: 'Loni Panchayat Office, Burhanpur, MP',
      role: 'admin',
      password: 'admin123',
      isActive: true
    });

    await adminUser.save();
    console.log('👤 Created admin user:', adminUser.email);

    // Create default data entry user
    const dataEntryUser = new User({
      name: 'Data Entry Operator',
      email: 'dataentry@loni.gov.in',
      phone: '9876543211',
      aadhaarNumber: '2345-6789-0123',
      address: 'Loni Village, Burhanpur, MP',
      role: 'data_entry',
      password: 'data123',
      isActive: true
    });

    await dataEntryUser.save();
    console.log('👤 Created data entry user:', dataEntryUser.email);

    // Create sample house registrations
    const sampleHouses = [
      {
        houseNumber: 'A-123',
        year: 2024,
        ownerName: 'राम कुमार शर्मा',
        aadhaarNumber: '3456-7890-1234',
        address: 'मुख्य मार्ग, लोनी, बुरहानपुर, मध्य प्रदेश',
        landTax: 5000,
        lightingTax: 1200,
        waterTax: 800,
        otherTaxes: 300,
        totalAmount: 7300,
        isPaid: true,
        paymentDate: new Date('2024-01-15'),
        paymentMethod: 'cash',
        remarks: 'Sample house registration',
        createdBy: adminUser._id
      },
      {
        houseNumber: 'B-456',
        year: 2024,
        ownerName: 'सुनीता देवी',
        aadhaarNumber: '4567-8901-2345',
        address: 'पुरानी बस्ती, लोनी, बुरहानपुर, मध्य प्रदेश',
        landTax: 3500,
        lightingTax: 1000,
        waterTax: 600,
        otherTaxes: 200,
        totalAmount: 5300,
        isPaid: false,
        remarks: 'Pending payment',
        createdBy: dataEntryUser._id
      },
      {
        houseNumber: 'C-789',
        year: 2024,
        ownerName: 'अमित पटेल',
        aadhaarNumber: '5678-9012-3456',
        address: 'नई बस्ती, लोनी, बुरहानपुर, मध्य प्रदेश',
        landTax: 7500,
        lightingTax: 1500,
        waterTax: 1000,
        otherTaxes: 500,
        totalAmount: 10500,
        isPaid: true,
        paymentDate: new Date('2024-01-20'),
        paymentMethod: 'online',
        remarks: 'Online payment received',
        createdBy: adminUser._id
      },
      {
        houseNumber: 'D-101',
        year: 2024,
        ownerName: 'लक्ष्मी बाई',
        aadhaarNumber: '6789-0123-4567',
        address: 'गांधी मार्ग, लोनी, बुरहानपुर, मध्य प्रदेश',
        landTax: 4200,
        lightingTax: 1100,
        waterTax: 700,
        otherTaxes: 250,
        totalAmount: 6250,
        isPaid: true,
        paymentDate: new Date('2024-01-25'),
        paymentMethod: 'cheque',
        remarks: 'Cheque payment',
        createdBy: dataEntryUser._id
      },
      {
        houseNumber: 'E-202',
        year: 2024,
        ownerName: 'राजेश कुमार',
        aadhaarNumber: '7890-1234-5678',
        address: 'शिवाजी नगर, लोनी, बुरहानपुर, मध्य प्रदेश',
        landTax: 6000,
        lightingTax: 1300,
        waterTax: 900,
        otherTaxes: 400,
        totalAmount: 8600,
        isPaid: false,
        remarks: 'Payment reminder sent',
        createdBy: adminUser._id
      }
    ];

    for (const houseData of sampleHouses) {
      const house = new House(houseData);
      await house.save();
    }

    console.log(`🏠 Created ${sampleHouses.length} sample house registrations`);

    // Get final counts
    const userCount = await User.countDocuments();
    const houseCount = await House.countDocuments();

    console.log('\n📊 Database seeded successfully!');
    console.log(`👥 Total users: ${userCount}`);
    console.log(`🏠 Total houses: ${houseCount}`);

    console.log('\n🔑 Default login credentials:');
    console.log('Admin: admin@loni.gov.in / admin123');
    console.log('Data Entry: dataentry@loni.gov.in / data123');

    console.log('\n🚀 You can now start the server with: npm start');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run the seed function
seedDatabase();
