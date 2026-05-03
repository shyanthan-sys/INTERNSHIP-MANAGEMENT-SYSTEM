const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');

// GET /analytics
router.get('/', async (req, res) => {
  try {
    const totalStudents = await Internship.countDocuments();
    const companies = await Internship.distinct('companyName');
    const totalCompanies = companies.length;

    const avgStipendAgg = await Internship.aggregate([
      { $group: { _id: null, avg: { $avg: '$stipend' } } }
    ]);
    const avgStipend = avgStipendAgg.length > 0 ? Math.round(avgStipendAgg[0].avg) : 0;

    const departmentStats = await Internship.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $project: { _id: 0, department: '$_id', count: 1 } },
      { $sort: { count: -1 } }
    ]);

    const stipendRanges = await Internship.aggregate([
      {
        $bucket: {
          groupBy: '$stipend',
          boundaries: [0, 5001, 10001, 20001],
          default: '20k+',
          output: { count: { $sum: 1 } }
        }
      }
    ]);

    // Format stipend ranges for frontend
    const formattedStipendRanges = stipendRanges.map(range => {
      let name = '';
      if (range._id === 0) name = '0 - 5k';
      else if (range._id === 5001) name = '5k - 10k';
      else if (range._id === 10001) name = '10k - 20k';
      else name = '20k+';

      return {
        range: name,
        count: range.count
      };
    });

    res.json({
      totalStudents,
      totalCompanies,
      avgStipend,
      departmentStats,
      stipendRanges: formattedStipendRanges
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ message: 'Server error fetching analytics data' });
  }
});

module.exports = router;
