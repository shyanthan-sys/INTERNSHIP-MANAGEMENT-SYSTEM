const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
const excelJS = require('exceljs');

// Create a new internship record
router.post('/', async (req, res) => {
  try {
    const internship = new Internship(req.body);
    await internship.save();
    res.status(201).json({ message: 'Internship record created successfully', data: internship });
  } catch (error) {
    res.status(400).json({ message: 'Failed to create record', error: error.message });
  }
});

// Get all internship records
router.get('/', async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch records', error: error.message });
  }
});

// Export to Excel
router.get('/export', async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    
    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet('Internships');
    
    worksheet.columns = [
      { header: 'Student Name', key: 'studentName', width: 25 },
      { header: 'Roll Number', key: 'rollNumber', width: 15 },
      { header: 'Department', key: 'department', width: 20 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Company Name', key: 'companyName', width: 25 },
      { header: 'Location', key: 'location', width: 20 },
      { header: 'Start Date', key: 'startDate', width: 15 },
      { header: 'End Date', key: 'endDate', width: 15 },
      { header: 'Duration', key: 'duration', width: 15 },
      { header: 'Stipend', key: 'stipend', width: 15 },
      { header: 'Mentor Name', key: 'mentorName', width: 20 },
      { header: 'Mentor Contact', key: 'mentorContact', width: 20 },
      { header: 'Mentor Role', key: 'mentorRole', width: 20 },
    ];
    
    // Style the header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).alignment = { horizontal: 'center' };
    
    internships.forEach((intern) => {
      worksheet.addRow({
        studentName: intern.studentName,
        rollNumber: intern.rollNumber,
        department: intern.department,
        email: intern.email,
        companyName: intern.companyName,
        location: intern.location,
        startDate: intern.startDate ? new Date(intern.startDate).toISOString().split('T')[0] : '',
        endDate: intern.endDate ? new Date(intern.endDate).toISOString().split('T')[0] : '',
        duration: intern.duration,
        stipend: intern.stipend,
        mentorName: intern.mentorName,
        mentorContact: intern.mentorContact,
        mentorRole: intern.mentorRole
      });
    });
    
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=internships.xlsx');
    
    await workbook.xlsx.write(res);
    res.status(200).end();
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate Excel file', error: error.message });
  }
});

// Update a record
router.put('/:id', async (req, res) => {
  try {
    const internship = await Internship.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!internship) return res.status(404).json({ message: 'Record not found' });
    res.status(200).json({ message: 'Record updated successfully', data: internship });
  } catch (error) {
    res.status(400).json({ message: 'Failed to update record', error: error.message });
  }
});

// Delete a record
router.delete('/:id', async (req, res) => {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id);
    if (!internship) return res.status(404).json({ message: 'Record not found' });
    res.status(200).json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete record', error: error.message });
  }
});

module.exports = router;
