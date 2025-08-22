const express = require('express');
const House = require('../models/House');
const { authenticateToken, requireAdminOrDataEntry } = require('../middleware/auth');
const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);
router.use(requireAdminOrDataEntry);

// @route   GET /api/reports/summary
// @desc    Get summary statistics for reports
// @access  Private
router.get('/summary', async (req, res) => {
  try {
    const { year, startDate, endDate, isPaid } = req.query;

    // Build match conditions
    const matchConditions = {};

    if (year) {
      matchConditions.year = parseInt(year);
    }

    if (startDate && endDate) {
      matchConditions.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    if (isPaid !== undefined && isPaid !== '') {
      matchConditions.isPaid = isPaid === 'true';
    }

    // Aggregate pipeline for summary statistics
    const summary = await House.aggregate([
      { $match: matchConditions },
      {
        $facet: {
          totalHouses: [{ $count: 'count' }],
          paidHouses: [
            { $match: { isPaid: true } },
            { $count: 'count' }
          ],
          unpaidHouses: [
            { $match: { isPaid: false } },
            { $count: 'count' }
          ],
          totalCollection: [
            { $match: { isPaid: true } },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } }
          ],
          pendingAmount: [
            { $match: { isPaid: false } },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } }
          ],
          taxBreakdown: [
            {
              $group: {
                _id: null,
                totalLandTax: { $sum: '$landTax' },
                totalLightingTax: { $sum: '$lightingTax' },
                totalWaterTax: { $sum: '$waterTax' },
                totalOtherTaxes: { $sum: '$otherTaxes' }
              }
            }
          ]
        }
      }
    ]);

    const result = summary[0];

    res.json({
      success: true,
      summary: {
        totalHouses: result.totalHouses[0]?.count || 0,
        paidHouses: result.paidHouses[0]?.count || 0,
        unpaidHouses: result.unpaidHouses[0]?.count || 0,
        totalCollection: result.totalCollection[0]?.total || 0,
        pendingAmount: result.pendingAmount[0]?.total || 0,
        taxBreakdown: result.taxBreakdown[0] || {
          totalLandTax: 0,
          totalLightingTax: 0,
          totalWaterTax: 0,
          totalOtherTaxes: 0
        }
      }
    });

  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({
      error: 'Failed to get summary',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/reports/detailed
// @desc    Get detailed report with filters
// @access  Private
router.get('/detailed', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 50,
      year,
      startDate,
      endDate,
      isPaid,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    const query = {};

    if (year) {
      query.year = parseInt(year);
    }

    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    if (isPaid !== undefined && isPaid !== '') {
      query.isPaid = isPaid === 'true';
    }

    if (search) {
      query.$or = [
        { systemId: { $regex: search, $options: 'i' } },
        { houseNumber: { $regex: search, $options: 'i' } },
        { ownerName: { $regex: search, $options: 'i' } },
        { aadhaarId: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query
    const houses = await House.find(query)
      .populate('createdBy', 'name systemId')
      .populate('updatedBy', 'name systemId')
      .sort(sort)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .exec();

    // Get total count
    const total = await House.countDocuments(query);

    // Calculate totals
    const totals = await House.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$totalAmount' },
          totalLandTax: { $sum: '$landTax' },
          totalLightingTax: { $sum: '$lightingTax' },
          totalWaterTax: { $sum: '$waterTax' },
          totalOtherTaxes: { $sum: '$otherTaxes' },
          paidAmount: {
            $sum: {
              $cond: [{ $eq: ['$isPaid', true] }, '$totalAmount', 0]
            }
          },
          unpaidAmount: {
            $sum: {
              $cond: [{ $eq: ['$isPaid', false] }, '$totalAmount', 0]
            }
          }
        }
      }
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
      totals: totals[0] || {
        totalAmount: 0,
        totalLandTax: 0,
        totalLightingTax: 0,
        totalWaterTax: 0,
        totalOtherTaxes: 0,
        paidAmount: 0,
        unpaidAmount: 0
      }
    });

  } catch (error) {
    console.error('Get detailed report error:', error);
    res.status(500).json({
      error: 'Failed to get detailed report',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/reports/yearly
// @desc    Get yearly collection report
// @access  Private
router.get('/yearly', async (req, res) => {
  try {
    const yearlyReport = await House.aggregate([
      {
        $group: {
          _id: '$year',
          totalHouses: { $sum: 1 },
          paidHouses: {
            $sum: { $cond: [{ $eq: ['$isPaid', true] }, 1, 0] }
          },
          unpaidHouses: {
            $sum: { $cond: [{ $eq: ['$isPaid', false] }, 1, 0] }
          },
          totalCollection: {
            $sum: { $cond: [{ $eq: ['$isPaid', true] }, '$totalAmount', 0] }
          },
          pendingAmount: {
            $sum: { $cond: [{ $eq: ['$isPaid', false] }, '$totalAmount', 0] }
          },
          totalAmount: { $sum: '$totalAmount' },
          landTax: { $sum: '$landTax' },
          lightingTax: { $sum: '$lightingTax' },
          waterTax: { $sum: '$waterTax' },
          otherTaxes: { $sum: '$otherTaxes' }
        }
      },
      { $sort: { _id: -1 } }
    ]);

    res.json({
      success: true,
      yearlyReport
    });

  } catch (error) {
    console.error('Get yearly report error:', error);
    res.status(500).json({
      error: 'Failed to get yearly report',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/reports/monthly
// @desc    Get monthly collection report for current year
// @access  Private
router.get('/monthly', async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;

    const monthlyReport = await House.aggregate([
      {
        $match: {
          year: parseInt(year),
          isPaid: true
        }
      },
      {
        $group: {
          _id: { $month: '$paymentDate' },
          totalCollection: { $sum: '$totalAmount' },
          totalHouses: { $sum: 1 },
          landTax: { $sum: '$landTax' },
          lightingTax: { $sum: '$lightingTax' },
          waterTax: { $sum: '$waterTax' },
          otherTaxes: { $sum: '$otherTaxes' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Fill missing months with zero values
    const completeReport = [];
    for (let month = 1; month <= 12; month++) {
      const monthData = monthlyReport.find(item => item._id === month);
      completeReport.push({
        month: month,
        monthName: new Date(year, month - 1, 1).toLocaleString('default', { month: 'long' }),
        totalCollection: monthData?.totalCollection || 0,
        totalHouses: monthData?.totalHouses || 0,
        landTax: monthData?.landTax || 0,
        lightingTax: monthData?.lightingTax || 0,
        waterTax: monthData?.waterTax || 0,
        otherTaxes: monthData?.otherTaxes || 0
      });
    }

    res.json({
      success: true,
      monthlyReport: completeReport,
      year: parseInt(year)
    });

  } catch (error) {
    console.error('Get monthly report error:', error);
    res.status(500).json({
      error: 'Failed to get monthly report',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/reports/export
// @desc    Export report data (placeholder for PDF/Excel export)
// @access  Private
router.get('/export', async (req, res) => {
  try {
    const { format = 'json', year, startDate, endDate, isPaid } = req.query;

    // Build query
    const query = {};

    if (year) {
      query.year = parseInt(year);
    }

    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    if (isPaid !== undefined && isPaid !== '') {
      query.isPaid = isPaid === 'true';
    }

    // Get data
    const houses = await House.find(query)
      .populate('createdBy', 'name systemId')
      .populate('updatedBy', 'name systemId')
      .sort({ createdAt: -1 })
      .exec();

    // Calculate summary
    const summary = await House.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          totalHouses: { $sum: 1 },
          totalCollection: {
            $sum: { $cond: [{ $eq: ['$isPaid', true] }, '$totalAmount', 0] }
          },
          pendingAmount: {
            $sum: { $cond: [{ $eq: ['$isPaid', false] }, '$totalAmount', 0] }
          }
        }
      }
    ]);

    const exportData = {
      summary: summary[0] || {
        totalHouses: 0,
        totalCollection: 0,
        pendingAmount: 0
      },
      houses: houses,
      exportInfo: {
        format,
        generatedAt: new Date().toISOString(),
        filters: { year, startDate, endDate, isPaid }
      }
    };

    if (format === 'json') {
      res.json({
        success: true,
        data: exportData
      });
    } else {
      // For PDF/Excel export, you would implement specific libraries
      // For now, return JSON with export instructions
      res.json({
        success: true,
        message: `Export in ${format.toUpperCase()} format requested`,
        data: exportData,
        note: 'Implement PDF/Excel export using libraries like jsPDF or exceljs'
      });
    }

  } catch (error) {
    console.error('Export report error:', error);
    res.status(500).json({
      error: 'Failed to export report',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/reports/analytics
// @desc    Get analytics data for charts
// @access  Private
router.get('/analytics', async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;

    // Get payment status distribution
    const paymentStatus = await House.aggregate([
      { $match: { year: parseInt(year) } },
      {
        $group: {
          _id: '$isPaid',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      }
    ]);

    // Get tax type breakdown
    const taxBreakdown = await House.aggregate([
      { $match: { year: parseInt(year) } },
      {
        $group: {
          _id: null,
          landTax: { $sum: '$landTax' },
          lightingTax: { $sum: '$lightingTax' },
          waterTax: { $sum: '$waterTax' },
          otherTaxes: { $sum: '$otherTaxes' }
        }
      }
    ]);

    // Get monthly collection trend
    const monthlyTrend = await House.aggregate([
      {
        $match: {
          year: parseInt(year),
          isPaid: true,
          paymentDate: { $exists: true }
        }
      },
      {
        $group: {
          _id: { $month: '$paymentDate' },
          collection: { $sum: '$totalAmount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      analytics: {
        paymentStatus,
        taxBreakdown: taxBreakdown[0] || {
          landTax: 0,
          lightingTax: 0,
          waterTax: 0,
          otherTaxes: 0
        },
        monthlyTrend,
        year: parseInt(year)
      }
    });

  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      error: 'Failed to get analytics',
      message: 'Internal server error'
    });
  }
});

module.exports = router;
