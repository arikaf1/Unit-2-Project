import React, { useState } from 'react';

// Displays a job listing card with One-Click Apply, Edit, and Delete actions
function JobCard({ job, onUpdateJob, onDeleteJob }) {
  const [applied, setApplied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [editForm, setEditForm] = useState({
    title: job.title,
    company: job.company,
    pay: job.pay,
    hours: job.hours,
    interview: job.interview,
    review: job.review,
  });

  const handleApply = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await fetch('http://localhost:8080/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'Applied',
          dateApplied: today,
          interviewDate: '',
          notes: 'Submitted via One-Click Apply',
          jobListing: { id: job.id },
        }),
      });

      if (response.ok) {
        setApplied(true);
        (`Successfully applied for ${job.title} at ${job.company}!`);
      }
    } catch (err) {
      console.error('Error submitting application:', err);
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    onUpdateJob(job.id, editForm);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <form onSubmit={handleSaveEdit} className="job-card-item">
        <h3 style={{ margin: '0 0 12px 0', color: '#212F3D' }}>Edit Job Listing</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <input
            type="text"
            value={editForm.title}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
            placeholder="Job Title"
            required
          />
          <input
            type="text"
            value={editForm.company}
            onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
            placeholder="Company"
            required
          />
          <input
            type="text"
            value={editForm.pay}
            onChange={(e) => setEditForm({ ...editForm, pay: e.target.value })}
            placeholder="Pay"
          />
          <input
            type="text"
            value={editForm.hours}
            onChange={(e) => setEditForm({ ...editForm, hours: e.target.value })}
            placeholder="Hours"
          />
          <input
            type="text"
            value={editForm.interview}
            onChange={(e) => setEditForm({ ...editForm, interview: e.target.value })}
            placeholder="Interviews"
          />
          <input
            type="text"
            value={editForm.review}
            onChange={(e) => setEditForm({ ...editForm, review: e.target.value })}
            placeholder="Reviews"
          />
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <button type="submit" className="action-btn" style={{ backgroundColor: '#04AA6D' }}>
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="action-btn"
            style={{ backgroundColor: '#6c757d' }}
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="job-card-item">
      <h3 style={{ margin: '0 0 4px 0', color: '#212F3D' }}>{job.title}</h3>
      <h4 style={{ margin: '0 0 12px 0', color: '#666' }}>{job.company}</h4>

      <p style={{ margin: '4px 0' }}><strong>💵 Pay:</strong> {job.pay}</p>
      <p style={{ margin: '4px 0' }}><strong>⏱️ Hours:</strong> {job.hours}</p>
      <p style={{ margin: '4px 0' }}><strong>💬 Interviews:</strong> {job.interview}</p>
      <p style={{ margin: '4px 0' }}><strong>⭐ Reviews:</strong> {job.review}</p>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
        <button
          onClick={handleApply}
          disabled={applied}
          className="action-btn"
          style={{ backgroundColor: applied ? '#bbb' : '#04AA6D' }}
        >
          {applied ? 'Applied ✓' : 'One-Click Apply'}
        </button>

        <button
          onClick={() => setIsEditing(true)}
          className="action-btn"
          style={{ backgroundColor: '#17a2b8' }}
        >
          Edit
        </button>

        <button
          onClick={() => onDeleteJob(job.id)}
          className="action-btn"
          style={{ backgroundColor: '#dc3545' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;
