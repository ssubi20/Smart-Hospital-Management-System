import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import './App.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const API_URL = 'http://localhost:5000/api/patients';

function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bp: '',
    sugar: '',
    symptoms: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    age: '',
    bp: '',
    sugar: '',
    symptoms: ''
  });

  // Fetch all patients
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/add`, {
        name: formData.name,
        age: Number(formData.age),
        bp: Number(formData.bp),
        sugar: Number(formData.sugar),
        symptoms: formData.symptoms
      });

      // Add new patient at top
      setPatients(prev => [response.data, ...prev]);

      // Reset form
      setFormData({
        name: '',
        age: '',
        bp: '',
        sugar: '',
        symptoms: ''
      });

      alert('Patient added successfully!');
    } catch (error) {
      console.error('Error adding patient:', error);
      alert('Error adding patient');
    }
  };

  // Delete patient
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setPatients(prev => prev.filter(patient => patient._id !== id));
        alert('Patient deleted successfully!');
      } catch (error) {
        console.error('Error deleting patient:', error);
        alert('Error deleting patient');
      }
    }
  };

  // Start editing a patient
  const handleEditClick = (patient) => {
    setEditingId(patient._id);
    setEditFormData({
      name: patient.name,
      age: patient.age,
      bp: patient.bp,
      sugar: patient.sugar,
      symptoms: patient.symptoms
    });
  };

  // Handle edit form input change
  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Update patient (triggers recalculation)
  const handleUpdatePatient = async (id) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        name: editFormData.name,
        age: Number(editFormData.age),
        bp: Number(editFormData.bp),
        sugar: Number(editFormData.sugar),
        symptoms: editFormData.symptoms
      });

      // Update patient in list with recalculated risk
      setPatients(prev => prev.map(patient => 
        patient._id === id ? response.data : patient
      ).sort((a, b) => b.riskScore - a.riskScore));

      setEditingId(null);
      alert('Patient updated successfully! Risk recalculated.');
    } catch (error) {
      console.error('Error updating patient:', error);
      alert('Error updating patient');
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData({
      name: '',
      age: '',
      bp: '',
      sugar: '',
      symptoms: ''
    });
  };

  // Filter patients based on search and priority
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === 'All' ? true : patient.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  // Calculate dashboard stats
  const totalPatients = patients.length;
  const criticalPatients = patients.filter(p => p.priority === 'Critical').length;
  const highRiskPatients = patients.filter(p => p.priority === 'High').length;
  const lowRiskPatients = patients.filter(p => p.priority === 'Low' || p.priority === 'Medium').length;

  // Prepare chart data
  const priorityData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Patient Priority Distribution',
        data: [
          patients.filter(p => p.priority === 'Critical').length,
          patients.filter(p => p.priority === 'High').length,
          patients.filter(p => p.priority === 'Medium').length,
          patients.filter(p => p.priority === 'Low').length
        ],
        backgroundColor: ['#d32f2f', '#ff6f00', '#fbc02d', '#388e3c']
      }
    ]
  };

  const riskScoreData = {
    labels: patients.slice(0, 10).map(p => p.name),
    datasets: [
      {
        label: 'Risk Score',
        data: patients.slice(0, 10).map(p => p.riskScore),
        backgroundColor: '#2196f3',
        borderColor: '#1976d2',
        borderWidth: 1
      }
    ]
  };

  return (
    <div className="container">
      <h1>🏥 Smart Hospital - Patient Management System</h1>

      {/* Form Section */}
      <div className="form-section">
        <h2>➕ Add New Patient</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleInputChange}
            required
          />

          <input
            type="number"
            name="bp"
            placeholder="Blood Pressure"
            value={formData.bp}
            onChange={handleInputChange}
            required
          />

          <input
            type="number"
            name="sugar"
            placeholder="Blood Sugar"
            value={formData.sugar}
            onChange={handleInputChange}
            required
          />

          <textarea
            name="symptoms"
            placeholder="Symptoms"
            value={formData.symptoms}
            onChange={handleInputChange}
            required
          />

          <button type="submit">Add Patient</button>
        </form>
      </div>

      {/* Dashboard Stats */}
      {patients.length > 0 && (
        <div className="dashboard-section">
          <h2>📊 Dashboard Overview</h2>
          <div className="stats-grid">
            <div className="stat-card total">
              <h3>Total Patients</h3>
              <p className="stat-number">{totalPatients}</p>
            </div>
            <div className="stat-card critical">
              <h3>Critical Patients</h3>
              <p className="stat-number">{criticalPatients}</p>
            </div>
            <div className="stat-card high">
              <h3>High Risk</h3>
              <p className="stat-number">{highRiskPatients}</p>
            </div>
            <div className="stat-card low">
              <h3>Low Risk</h3>
              <p className="stat-number">{lowRiskPatients}</p>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {patients.length > 0 && (
        <div className="charts-section">
          <h2>📈 Analytics & Visualizations</h2>
          <div className="charts-grid">
            <div className="chart-container">
              <h3>Priority Distribution</h3>
              <Pie data={priorityData} options={{
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                }
              }} />
            </div>
            <div className="chart-container">
              <h3>Risk Score Comparison (Top 10)</h3>
              <Bar data={riskScoreData} options={{
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 100
                  }
                },
                plugins: {
                  legend: {
                    display: false
                  }
                }
              }} />
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter Section */}
      <div className="patients-section">
        <h2>👥 Patient List</h2>
        
        <div className="filter-section">
          <input
            type="text"
            placeholder="🔍 Search by patient name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-box"
          />

          <select 
            value={priorityFilter} 
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="filter-dropdown"
          >
            <option value="All">All Priorities</option>
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟠 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : patients.length === 0 ? (
          <p>No patients found</p>
        ) : filteredPatients.length === 0 ? (
          <p>No patients match your search criteria</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>BP</th>
                <th>Sugar</th>
                <th>Symptoms</th>
                <th>Risk Score</th>
                <th>Priority</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(patient => (
                <tr key={patient._id}>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.bp}</td>
                  <td>{patient.sugar}</td>
                  <td>{patient.symptoms}</td>
                  <td>{patient.riskScore}</td>
                  <td className={`priority-${patient.priority?.toLowerCase()}`}>
                    {patient.priority}
                  </td>
                  <td>
                    <button 
                      className="edit-btn"
                      onClick={() => handleEditClick(patient)}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(patient._id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        
        {filteredPatients.length > 0 && (
          <p className="results-count">Showing {filteredPatients.length} of {patients.length} patients</p>
        )}
      </div>

      {/* Edit Modal */}
      {editingId && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>📝 Update Patient Vitals (Risk will be Recalculated)</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleUpdatePatient(editingId); }}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={editFormData.name}
                onChange={handleEditInputChange}
                required
              />

              <input
                type="number"
                name="age"
                placeholder="Age"
                value={editFormData.age}
                onChange={handleEditInputChange}
                required
              />

              <input
                type="number"
                name="bp"
                placeholder="Blood Pressure"
                value={editFormData.bp}
                onChange={handleEditInputChange}
                required
              />

              <input
                type="number"
                name="sugar"
                placeholder="Blood Sugar"
                value={editFormData.sugar}
                onChange={handleEditInputChange}
                required
              />

              <textarea
                name="symptoms"
                placeholder="Symptoms"
                value={editFormData.symptoms}
                onChange={handleEditInputChange}
                required
              />

              <div className="modal-buttons">
                <button type="submit" className="save-btn">💾 Save Changes</button>
                <button type="button" className="cancel-btn" onClick={handleCancelEdit}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
