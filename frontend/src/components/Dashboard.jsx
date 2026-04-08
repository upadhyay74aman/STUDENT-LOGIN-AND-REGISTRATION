import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  
  // Update Password state
  const [pwdData, setPwdData] = useState({ oldPassword: '', newPassword: '' });
  const [pwdMsg, setPwdMsg] = useState({ text: '', type: '' });
  
  // Update Course state
  const [courseData, setCourseData] = useState('');
  const [courseMsg, setCourseMsg] = useState({ text: '', type: '' });

  const navigate = useNavigate();

  useEffect(() => {
    // Check if token exists, if not redirect to login
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
    } else {
      setUser(JSON.parse(userData));
      setCourseData(JSON.parse(userData).course);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handlePwdChange = (e) => {
    setPwdData({ ...pwdData, [e.target.name]: e.target.value });
  };

  const handlePwdSubmit = async (e) => {
    e.preventDefault();
    setPwdMsg({ text: '', type: '' });
    
    try {
      await api.put('/update-password', pwdData);
      setPwdMsg({ text: 'Password updated successfully!', type: 'success' });
      setPwdData({ oldPassword: '', newPassword: '' });
    } catch (err) {
      setPwdMsg({ 
        text: err.response?.data?.message || 'Failed to update password', 
        type: 'error' 
      });
    }
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    setCourseMsg({ text: '', type: '' });
    
    try {
      const response = await api.put('/update-course', { course: courseData });
      
      // Update local storage user data
      const updatedUser = { ...user, course: response.data.course };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setCourseMsg({ text: 'Course updated successfully!', type: 'success' });
    } catch (err) {
      setCourseMsg({ 
        text: err.response?.data?.message || 'Failed to update course', 
        type: 'error' 
      });
    }
  };

  if (!user) return null; // loading state essentially

  return (
    <div className="dashboard-container">
      <h2 style={{ textAlign: 'left', marginBottom: '2rem' }}>Welcome, {user.name}</h2>
      
      <div className="dashboard-grid">
        
        {/* Left Column: Student Details & Course Update */}
        <div>
          <div className="dashboard-card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Student Details</h3>
            <div className="info-row">
              <span className="info-label">Name</span>
              <span className="info-value">{user.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-row" style={{ borderBottom: 'none' }}>
              <span className="info-label">Current Course</span>
              <span className="info-value" style={{ color: 'var(--primary)' }}>{user.course}</span>
            </div>
          </div>

          <div className="dashboard-card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Change Course</h3>
            {courseMsg.text && (
              <div className={courseMsg.type === 'error' ? 'error-msg' : 'success-msg'}>
                {courseMsg.text}
              </div>
            )}
            <form onSubmit={handleCourseSubmit}>
              <div className="form-group">
                <label htmlFor="course">Select New Course</label>
                <select
                  id="course"
                  name="course"
                  value={courseData}
                  onChange={(e) => setCourseData(e.target.value)}
                  required
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>
              <button type="submit" className="btn mt-4">Update Course</button>
            </form>
          </div>
        </div>

        {/* Right Column: Update Password & Logout */}
        <div>
          <div className="dashboard-card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Update Password</h3>
            {pwdMsg.text && (
              <div className={pwdMsg.type === 'error' ? 'error-msg' : 'success-msg'}>
                {pwdMsg.text}
              </div>
            )}
            <form onSubmit={handlePwdSubmit}>
              <div className="form-group">
                <label htmlFor="oldPassword">Old Password</label>
                <input
                  type="password"
                  id="oldPassword"
                  name="oldPassword"
                  value={pwdData.oldPassword}
                  onChange={handlePwdChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  value={pwdData.newPassword}
                  onChange={handlePwdChange}
                  required
                />
              </div>
              <button type="submit" className="btn mt-4">Change Password</button>
            </form>
          </div>
          
          <div className="dashboard-card" style={{ textAlign: 'center' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Account Settings</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              Securely log out of your session.
            </p>
            <button onClick={handleLogout} className="btn btn-logout">
              Logout Securely
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
