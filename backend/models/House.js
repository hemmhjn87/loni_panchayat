const mongoose = require('mongoose');

const housePhotoSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  path: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    required: true
  },
  mimeType: {
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

const houseSchema = new mongoose.Schema({
  systemId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `LONI${Date.now().toString().slice(-6)}`;
    }
  },
  aadhaarId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `AADH${Date.now().toString().slice(-6)}`;
    }
  },
  houseNumber: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true,
    min: 2020,
    max: 2030
  },
  ownerName: {
    type: String,
    required: true,
    trim: true
  },
  aadhaarNumber: {
    type: String,
    required: true,
    unique: true,
    // Encrypted Aadhaar number
    validate: {
      validator: function(v) {
        return /^\d{4}-\d{4}-\d{4}$/.test(v);
      },
      message: 'Aadhaar number must be in format XXXX-XXXX-XXXX'
    }
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  // Tax details
  landTax: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  lightingTax: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  waterTax: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  otherTaxes: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  // Payment status
  isPaid: {
    type: Boolean,
    default: false
  },
  paymentDate: {
    type: Date
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'online', 'cheque', 'other'],
    default: 'cash'
  },
  paymentReceipt: {
    type: String
  },
  // Photos
  photos: [housePhotoSchema],
  // Metadata
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'pending'],
    default: 'active'
  },
  remarks: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Indexes for better query performance
houseSchema.index({ systemId: 1, aadhaarId: 1, houseNumber: 1 });
houseSchema.index({ ownerName: 1, year: 1 });
houseSchema.index({ isPaid: 1, year: 1 });
houseSchema.index({ createdBy: 1, createdAt: 1 });

// Calculate total amount before saving
houseSchema.pre('save', function(next) {
  this.totalAmount = this.landTax + this.lightingTax + this.waterTax + this.otherTaxes;
  next();
});

// Virtual for payment status
houseSchema.virtual('paymentStatus').get(function() {
  if (this.isPaid) {
    return 'Paid';
  }
  return 'Pending';
});

// Virtual for formatted total amount
houseSchema.virtual('formattedTotalAmount').get(function() {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
  }).format(this.totalAmount);
});

// Static method to get dashboard stats
houseSchema.statics.getDashboardStats = async function() {
  const currentYear = new Date().getFullYear();
  
  const stats = await this.aggregate([
    {
      $facet: {
        totalHouses: [{ $count: 'count' }],
        totalCollection: [
          { $match: { isPaid: true } },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ],
        pendingPayments: [
          { $match: { isPaid: false } },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ],
        thisMonthCollection: [
          { 
            $match: { 
              isPaid: true,
              paymentDate: {
                $gte: new Date(currentYear, new Date().getMonth(), 1),
                $lt: new Date(currentYear, new Date().getMonth() + 1, 1)
              }
            }
          },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ],
        lastMonthCollection: [
          { 
            $match: { 
              isPaid: true,
              paymentDate: {
                $gte: new Date(currentYear, new Date().getMonth() - 1, 1),
                $lt: new Date(currentYear, new Date().getMonth(), 1)
              }
            }
          },
          { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ]
      }
    }
  ]);

  return {
    totalHouses: stats[0].totalHouses[0]?.count || 0,
    totalCollection: stats[0].totalCollection[0]?.total || 0,
    pendingPayments: stats[0].pendingPayments[0]?.total || 0,
    thisMonthCollection: stats[0].thisMonthCollection[0]?.total || 0,
    lastMonthCollection: stats[0].lastMonthCollection[0]?.total || 0
  };
};

// JSON serialization
houseSchema.methods.toJSON = function() {
  const house = this.toObject();
  // Don't expose sensitive Aadhaar number in API responses
  delete house.aadhaarNumber;
  return house;
};

module.exports = mongoose.model('House', houseSchema);
