import React, { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import InternshipForm from './components/InternshipForm';
import InternshipTable from './components/InternshipTable';
import Dashboard from './components/Dashboard';
import { getInternships } from './api';

function App() {
  const [internships, setInternships] = useState([]);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  const fetchInternships = async () => {
    try {
      setLoading(true);
      const data = await getInternships();
      setInternships(data);
    } catch (error) {
      console.error('Error fetching internships:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const handleEdit = (record) => {
    setCurrentRecord(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Internship Management System</h1>
        <p>Manage and track all student internships seamlessly</p>

        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            Manage Internships
          </button>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <Dashboard />
        ) : (
          <>
            <InternshipForm 
              onSuccess={fetchInternships} 
              currentRecord={currentRecord} 
              setCurrentRecord={setCurrentRecord} 
            />
            
            {loading ? (
              <div className="loading-state card">Loading records...</div>
            ) : (
              <InternshipTable 
                internships={internships} 
                onEdit={handleEdit} 
                onRefresh={fetchInternships} 
              />
            )}
          </>
        )}
      </main>

      <ToastContainer position="bottom-right" theme="colored" />
    </div>
  );
}

export default App;
