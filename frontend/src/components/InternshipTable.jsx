import React from 'react';
import { Pencil, Trash2, Download } from 'lucide-react';
import { deleteInternship, exportInternships } from '../api';
import { toast } from 'react-toastify';

const InternshipTable = ({ internships, onEdit, onRefresh }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await deleteInternship(id);
        toast.success('Record deleted successfully');
        onRefresh();
      } catch (error) {
        toast.error('Failed to delete record');
      }
    }
  };

  if (!internships || internships.length === 0) {
    return (
      <div className="card empty-state">
        <p>No internship records found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-header">
        <h2>Internship Records</h2>
        <button className="btn btn-success" onClick={exportInternships}>
          <Download size={18} /> Export to Excel
        </button>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Roll Number</th>
              <th>Company</th>
              <th>Duration</th>
              <th>Stipend</th>
              <th>Mentor</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {internships.map((intern) => (
              <tr key={intern._id}>
                <td>
                  <strong>{intern.studentName}</strong>
                  <br/>
                  <span className="text-small text-muted">{intern.department}</span>
                </td>
                <td>{intern.rollNumber}</td>
                <td>
                  <strong>{intern.companyName}</strong>
                  <br/>
                  <span className="text-small text-muted">{intern.location}</span>
                </td>
                <td>
                  {intern.duration}
                  <br/>
                  <span className="text-small text-muted">
                    {intern.startDate ? new Date(intern.startDate).toLocaleDateString() : ''} - 
                    {intern.endDate ? new Date(intern.endDate).toLocaleDateString() : ''}
                  </span>
                </td>
                <td>₹{intern.stipend}</td>
                <td>
                  {intern.mentorName}
                  <br/>
                  <span className="text-small text-muted">{intern.mentorContact}</span>
                </td>
                <td className="actions">
                  <button className="btn-icon text-primary" onClick={() => onEdit(intern)} title="Edit">
                    <Pencil size={18} />
                  </button>
                  <button className="btn-icon text-danger" onClick={() => handleDelete(intern._id)} title="Delete">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InternshipTable;
