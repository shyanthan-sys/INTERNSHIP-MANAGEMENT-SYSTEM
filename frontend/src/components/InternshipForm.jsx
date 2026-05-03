import React, { useState, useEffect } from 'react';
import { createInternship, updateInternship } from '../api';
import { toast } from 'react-toastify';

const InternshipForm = ({ onSuccess, currentRecord, setCurrentRecord }) => {
  const initialState = {
    studentName: '',
    rollNumber: '',
    department: '',
    email: '',
    companyName: '',
    location: '',
    startDate: '',
    endDate: '',
    duration: '',
    stipend: '',
    mentorName: '',
    mentorContact: '',
    mentorRole: ''
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (currentRecord) {
      setFormData({
        ...currentRecord,
        startDate: currentRecord.startDate ? currentRecord.startDate.split('T')[0] : '',
        endDate: currentRecord.endDate ? currentRecord.endDate.split('T')[0] : ''
      });
    } else {
      setFormData(initialState);
    }
  }, [currentRecord]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentRecord) {
        await updateInternship(currentRecord._id, formData);
        toast.success('Record updated successfully');
      } else {
        await createInternship(formData);
        toast.success('Record added successfully');
      }
      setFormData(initialState);
      setCurrentRecord(null);
      onSuccess();
    } catch (error) {
      toast.error('Operation failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="card form-card">
      <h2>{currentRecord ? 'Edit Internship' : 'Add New Internship'}</h2>
      <form onSubmit={handleSubmit} className="internship-form">
        <div className="form-section">
          <h3>Student Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Student Name</label>
              <input type="text" name="studentName" value={formData.studentName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Roll Number</label>
              <input type="text" name="rollNumber" value={formData.rollNumber} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Department</label>
              <input type="text" name="department" value={formData.department} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Internship Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Company Name</label>
              <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Duration</label>
              <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 6 Months" required />
            </div>
            <div className="form-group">
              <label>Stipend (monthly)</label>
              <input type="number" name="stipend" value={formData.stipend} onChange={handleChange} required />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Mentor Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Mentor Name</label>
              <input type="text" name="mentorName" value={formData.mentorName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Mentor Contact</label>
              <input type="text" name="mentorContact" value={formData.mentorContact} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Mentor Role</label>
              <input type="text" name="mentorRole" value={formData.mentorRole} onChange={handleChange} required />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {currentRecord ? 'Update Record' : 'Add Record'}
          </button>
          {currentRecord && (
            <button type="button" className="btn btn-secondary" onClick={() => {setCurrentRecord(null); setFormData(initialState);}}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default InternshipForm;
