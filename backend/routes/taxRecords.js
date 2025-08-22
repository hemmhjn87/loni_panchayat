const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const House = require('../models/House');
const { authenticateToken, requireAdminOrDataEntry } = require('../middleware/auth');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/houses';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
    files: 10 // Maximum 10 files
  },
  fileFilter: (req, file, cb) => {
    // Allow only images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Apply authentication middleware to all routes
router.use(authenticateToken);
router.use(requireAdminOrDataEntry);

// @route   GET /api/tax-records
// @desc    Get all house registrations with filters and pagination
// @access  Private
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      year = '',
      status = '',
      isPaid = ''
    } = req.query;

    // Build query
    const query = {};
    
    if (search) {
      query.$or = [
        { systemId: { $regex: search, $options: 'i' } },
        { houseNumber: { $regex: search, $options: 'i' } },
        { ownerName: { $regex: search, $options: 'i' } },
        { aadhaarId: { $regex: search, $options: 'i' } }
      ];
    }

    if (year) {
      query.year = parseInt(year);
    }

    if (status) {
      query.status = status;
    }

    if (isPaid !== '') {
      query.isPaid = isPaid === 'true';
    }

    // Execute query with pagination
    const houses = await House.find(query)
      .populate('createdBy', 'name systemId')
      .populate('updatedBy', 'name systemId')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await House.countDocuments(query);

    // Calculate total collection
    const totalCollection = await House.aggregate([
      { $match: query },
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    res.json({
      success: true,
      houses,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalHouses: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      },
      totalCollection: totalCollection[0]?.total || 0
    });

  } catch (error) {
    console.error('Get houses error:', error);
    res.status(500).json({
      error: 'Failed to get houses',
      message: 'Internal server error'
    });
  }
});

// @route   POST /api/tax-records
// @desc    Register new house with tax details
// @access  Private
router.post('/', upload.array('photos', 10), async (req, res) => {
  try {
    const {
      houseNumber,
      year,
      ownerName,
      aadhaarNumber,
      address,
      landTax,
      lightingTax,
      waterTax,
      otherTaxes,
      remarks
    } = req.body;

    // Validate required fields
    if (!houseNumber || !year || !ownerName || !aadhaarNumber || !address) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'House number, year, owner name, Aadhaar number, and address are required'
      });
    }

    // Validate Aadhaar format
    const aadhaarRegex = /^\d{4}-\d{4}-\d{4}$/;
    if (!aadhaarRegex.test(aadhaarNumber)) {
      return res.status(400).json({
        error: 'Invalid Aadhaar format',
        message: 'Aadhaar number must be in format XXXX-XXXX-XXXX'
      });
    }

    // Check if house number already exists for the same year
    const existingHouse = await House.findOne({
      houseNumber,
      year: parseInt(year)
    });

    if (existingHouse) {
      return res.status(400).json({
        error: 'House already registered',
        message: 'This house number is already registered for the specified year'
      });
    }

    // Check if Aadhaar already exists
    const existingAadhaar = await House.findOne({ aadhaarNumber });
    if (existingAadhaar) {
      return res.status(400).json({
        error: 'Aadhaar already registered',
        message: 'A house with this Aadhaar number is already registered'
      });
    }

    // Process uploaded photos
    const photos = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        photos.push({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          size: file.size,
          mimeType: file.mimetype
        });
      });
    }

    // Create new house registration
    const newHouse = new House({
      houseNumber,
      year: parseInt(year),
      ownerName,
      aadhaarNumber,
      address,
      landTax: parseFloat(landTax) || 0,
      lightingTax: parseFloat(lightingTax) || 0,
      waterTax: parseFloat(waterTax) || 0,
      otherTaxes: parseFloat(otherTaxes) || 0,
      photos,
      remarks,
      createdBy: req.user._id
    });

    await newHouse.save();

    // Populate creator info
    await newHouse.populate('createdBy', 'name systemId');

    res.status(201).json({
      success: true,
      message: 'House registered successfully',
      house: newHouse
    });

  } catch (error) {
    console.error('Create house error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation error',
        message: Object.values(error.errors).map(err => err.message).join(', ')
      });
    }

    res.status(500).json({
      error: 'Failed to register house',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/tax-records/:id
// @desc    Get house by ID
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const house = await House.findById(req.params.id)
      .populate('createdBy', 'name systemId')
      .populate('updatedBy', 'name systemId');
    
    if (!house) {
      return res.status(404).json({
        error: 'House not found',
        message: 'House with this ID does not exist'
      });
    }

    res.json({
      success: true,
      house
    });

  } catch (error) {
    console.error('Get house error:', error);
    res.status(500).json({
      error: 'Failed to get house',
      message: 'Internal server error'
    });
  }
});

// @route   PUT /api/tax-records/:id
// @desc    Update house registration
// @access  Private
router.put('/:id', upload.array('photos', 10), async (req, res) => {
  try {
    const {
      houseNumber,
      year,
      ownerName,
      aadhaarNumber,
      address,
      landTax,
      lightingTax,
      waterTax,
      otherTaxes,
      isPaid,
      paymentMethod,
      paymentReceipt,
      remarks
    } = req.body;

    const house = await House.findById(req.params.id);
    
    if (!house) {
      return res.status(404).json({
        error: 'House not found',
        message: 'House with this ID does not exist'
      });
    }

    // Check if house number is being changed and if it already exists
    if (houseNumber && houseNumber !== house.houseNumber) {
      const existingHouse = await House.findOne({
        houseNumber,
        year: parseInt(year) || house.year,
        _id: { $ne: req.params.id }
      });
      if (existingHouse) {
        return res.status(400).json({
          error: 'House number already exists',
          message: 'This house number is already registered for the specified year'
        });
      }
    }

    // Check if Aadhaar is being changed and if it already exists
    if (aadhaarNumber && aadhaarNumber !== house.aadhaarNumber) {
      const existingAadhaar = await House.findOne({
        aadhaarNumber,
        _id: { $ne: req.params.id }
      });
      if (existingAadhaar) {
        return res.status(400).json({
          error: 'Aadhaar already exists',
          message: 'A house with this Aadhaar number is already registered'
        });
      }
    }

    // Process new photos if uploaded
    let newPhotos = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        newPhotos.push({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          size: file.size,
          mimeType: file.mimetype
        });
      });
    }

    // Update house
    const updateData = {
      houseNumber,
      year: year ? parseInt(year) : undefined,
      ownerName,
      aadhaarNumber,
      address,
      landTax: landTax ? parseFloat(landTax) : undefined,
      lightingTax: lightingTax ? parseFloat(lightingTax) : undefined,
      waterTax: waterTax ? parseFloat(waterTax) : undefined,
      otherTaxes: otherTaxes ? parseFloat(otherTaxes) : undefined,
      isPaid: isPaid !== undefined ? isPaid === 'true' : undefined,
      paymentMethod,
      paymentReceipt,
      remarks,
      updatedBy: req.user._id
    };

    // Add new photos to existing ones
    if (newPhotos.length > 0) {
      updateData.$push = { photos: { $each: newPhotos } };
    }

    const updatedHouse = await House.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
    .populate('createdBy', 'name systemId')
    .populate('updatedBy', 'name systemId');

    res.json({
      success: true,
      message: 'House updated successfully',
      house: updatedHouse
    });

  } catch (error) {
    console.error('Update house error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation error',
        message: Object.values(error.errors).map(err => err.message).join(', ')
      });
    }

    res.status(500).json({
      error: 'Failed to update house',
      message: 'Internal server error'
    });
  }
});

// @route   DELETE /api/tax-records/:id
// @desc    Delete house registration (Admin only)
// @access  Private (Admin)
router.delete('/:id', requireAdminOrDataEntry, async (req, res) => {
  try {
    const house = await House.findById(req.params.id);
    
    if (!house) {
      return res.status(404).json({
        error: 'House not found',
        message: 'House with this ID does not exist'
      });
    }

    // Delete associated photos from filesystem
    if (house.photos && house.photos.length > 0) {
      house.photos.forEach(photo => {
        if (fs.existsSync(photo.path)) {
          fs.unlinkSync(photo.path);
        }
      });
    }

    await House.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'House deleted successfully'
    });

  } catch (error) {
    console.error('Delete house error:', error);
    res.status(500).json({
      error: 'Failed to delete house',
      message: 'Internal server error'
    });
  }
});

// @route   POST /api/tax-records/:id/mark-paid
// @desc    Mark house as paid
// @access  Private
router.post('/:id/mark-paid', async (req, res) => {
  try {
    const { paymentMethod, paymentReceipt } = req.body;

    const house = await House.findById(req.params.id);
    
    if (!house) {
      return res.status(404).json({
        error: 'House not found',
        message: 'House with this ID does not exist'
      });
    }

    if (house.isPaid) {
      return res.status(400).json({
        error: 'Already paid',
        message: 'This house is already marked as paid'
      });
    }

    house.isPaid = true;
    house.paymentDate = new Date();
    house.paymentMethod = paymentMethod || 'cash';
    house.paymentReceipt = paymentReceipt;
    house.updatedBy = req.user._id;

    await house.save();

    await house.populate('updatedBy', 'name systemId');

    res.json({
      success: true,
      message: 'Payment recorded successfully',
      house
    });

  } catch (error) {
    console.error('Mark paid error:', error);
    res.status(500).json({
      error: 'Failed to mark as paid',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/tax-records/search/aadhaar/:aadhaar
// @desc    Search house by Aadhaar number
// @access  Private
router.get('/search/aadhaar/:aadhaar', async (req, res) => {
  try {
    const { aadhaar } = req.params;
    
    const houses = await House.find({
      $or: [
        { aadhaarNumber: aadhaar },
        { aadhaarId: aadhaar }
      ]
    })
    .populate('createdBy', 'name systemId')
    .populate('updatedBy', 'name systemId')
    .sort({ year: -1 });

    res.json({
      success: true,
      houses,
      count: houses.length
    });

  } catch (error) {
    console.error('Search by Aadhaar error:', error);
    res.status(500).json({
      error: 'Failed to search by Aadhaar',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/tax-records/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private
router.get('/dashboard/stats', async (req, res) => {
  try {
    const stats = await House.getDashboardStats();

    res.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      error: 'Failed to get dashboard stats',
      message: 'Internal server error'
    });
  }
});

module.exports = router;
