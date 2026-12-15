import React, { useState, useEffect } from 'react';
import CustomButton from './CustomButton';
import FormInput from './FormInput';

// Tracks job applications with manual logging, stage updates, interview dates, and deletion
function StatusTracker() {
  const [trackedJobs, setTrackedJobs] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newStatus, setNewStatus] = useState('Applied');
  const [formError, setFormError] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    company: '',
    status: 'Applied',
    interviewDate: '',
  });

  useEffect(() => {
    fetch('http://localhost:8080/api/applications')
      .then((res) => res.json())
      .then((data) => setTrackedJobs(data))
      .catch((err) => console.error('Error fetching applications:', err));
  }, []);

  const handleAddTrack = async (e) => {
    e.preventDefault();
    if (!newTitle || !newCompany) {
      setFormError('Please fill out the Job Title and Company!');
      return;
    }
    setFormError('');


    const newLogItem = {
      title: newTitle,
      company: newCompany,
      status: newStatus,
      dateApplied: new Date().toISOString().split('T')[0],
      interviewDate: '',
    };

    try {
      const res = await fetch('http://localhost:8080/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLogItem),
      });
      const savedItem = await res.json();
      setTrackedJobs([savedItem, ...trackedJobs]);
      setNewTitle('');
      setNewCompany('');
      setNewStatus('Applied');
    } catch (err) {
      console.error('Error adding application:', err);
    }
  };

  const handleStatusChange = async (item, updatedStatus) => {
    try {
      const res = await fetch(`http://localhost:8080/api/applications/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...item,
          status: updatedStatus,
        }),
      });
      const saved = await res.json();
      setTrackedJobs(trackedJobs.map((job) => (job.id === item.id ? saved : job)));
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditForm({
      title: item.title || item.jobListing?.title || '',
      company: item.company || item.jobListing?.company || '',
      status: item.status || 'Applied',
      interviewDate: item.interviewDate || '',
    });
  };

  const handleSaveEdit = async (e, item) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:8080/api/applications/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...item,
          title: editForm.title,
          company: editForm.company,
          status: editForm.status,
          interviewDate: editForm.interviewDate,
        }),
      });
      const saved = await res.json();
      setTrackedJobs(trackedJobs.map((job) => (job.id === item.id ? saved : job)));
      setEditingId(null);
    } catch (err) {
      console.error('Error saving edit:', err);
    }
  };

  const handleDeleteTrack = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/applications/${id}`, {
        method: 'DELETE',
      });
      setTrackedJobs(trackedJobs.filter((job) => job.id !== id));
    } catch (err) {
      console.error('Error deleting application:', err);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <h2 style={{ color: '#212F3D' }}>📊 Application Status Tracker</h2>
      <p style={{ color: '#666' }}>Keep tabs on where your resume is sitting across companies.</p>

      <form onSubmit={handleAddTrack} style={{ border: '1px solid #ccc', padding: '16px', background: '#fdfdfd', marginBottom: '24px' }}>
        <h4 style={{ margin: '0 0 12px 0' }}>Log an Application Entry</h4>

        <FormInput
          label="Job Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="e.g. Developer"
        />

        <FormInput
          label="Company"
          value={newCompany}
          onChange={(e) => setNewCompany(e.target.value)}
          placeholder="e.g. Netflix"
        />

        <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>Current Stage</label>
        <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="form-input-field" style={{ background: '#fff', height: '38px' }}>
          <option value="Applied">Applied 📁</option>
          <option value="Interviewing">Interviewing 💬</option>
          <option value="Offered">Offered 🎉</option>
          <option value="Rejected">Closed ❌</option>
        </select>

        {formError && (
          <p style={{ color: '#dc3545', fontSize: '13px', margin: '4px 0 8px 0' }}>
            {formError}
          </p>
        )}

        <CustomButton type="submit" style={{ width: '100%', marginTop: '6px' }}>
          Add Log Entry
        </CustomButton>
      </form>

      <div className="grid-row">
        {trackedJobs.map((item) => {
          const displayTitle = item.title || item.jobListing?.title;
          const displayCompany = item.company || item.jobListing?.company;

          if (editingId === item.id) {
            return (
              <form key={item.id} onSubmit={(e) => handleSaveEdit(e, item)} className="job-card-item">
                <h4 style={{ margin: '0 0 8px 0' }}>Edit / Log Interview</h4>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  placeholder="Job Title"
                  className="form-input-field"
                  required
                />
                <input
                  type="text"
                  value={editForm.company}
                  onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                  placeholder="Company"
                  className="form-input-field"
                  required
                />
                <input
                  type="text"
                  value={editForm.interviewDate}
                  onChange={(e) => setEditForm({ ...editForm, interviewDate: e.target.value })}
                  placeholder="Interview Date / Round (e.g. 2nd Round - Dec 18)"
                  className="form-input-field"
                />
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <CustomButton type="submit" style={{ backgroundColor: '#04AA6D', padding: '4px 10px', fontSize: '12px' }}>
                    Save
                  </CustomButton>
                  <CustomButton
                    type="button"
                    onClick={() => setEditingId(null)}
                    style={{ backgroundColor: '#6c757d', padding: '4px 10px', fontSize: '12px' }}
                  >
                    Cancel
                  </CustomButton>
                </div>
              </form>
            );
          }

          return (
            <div
              key={item.id}
              className="job-card-item"
              style={{
                borderLeftColor:
                  item.status === 'Offered'
                    ? '#16a34a'
                    : item.status === 'Interviewing'
                    ? '#0284c7'
                    : '#64748b',
              }}
            >
              <h4 style={{ margin: '0 0 4px 0' }}>{displayTitle}</h4>
              <h5 style={{ margin: '0 0 12px 0', color: '#666' }}>{displayCompany}</h5>

              <div style={{ margin: '8px 0', fontSize: '14px' }}>
                <strong>Current Stage: </strong>
                <select
                  value={item.status}
                  onChange={(e) => handleStatusChange(item, e.target.value)}
                  style={{ padding: '4px 6px', borderRadius: '4px', fontSize: '12px' }}
                >
                  <option value="Applied">Applied 📁</option>
                  <option value="Interviewing">Interviewing 💬</option>
                  <option value="Offered">Offered 🎉</option>
                  <option value="Rejected">Closed ❌</option>
                </select>
              </div>

              {item.interviewDate && (
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#0284c7' }}>
                  <strong>Interview:</strong> {item.interviewDate}
                </p>
              )}

              <p style={{ margin: '4px 0', fontSize: '14px', color: '#999' }}>
                Date Applied: {item.dateApplied}
              </p>

              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <CustomButton
                  onClick={() => startEditing(item)}
                  style={{ backgroundColor: '#17a2b8', padding: '4px 10px', fontSize: '12px' }}
                >
                  Edit / Log Interview
                </CustomButton>

                <CustomButton
                  onClick={() => handleDeleteTrack(item.id)}
                  style={{ backgroundColor: '#dc3545', padding: '4px 10px', fontSize: '12px' }}
                >
                  Delete
                </CustomButton>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StatusTracker;

