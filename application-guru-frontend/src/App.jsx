import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import JobCard from './components/JobCard';
import './App.css';
import About from './components/About';
import NewJobForm from './components/NewJobForm';
import StatusTracker from './components/StatusTracker';

// Main application component defining routes and transparent job board
function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('All');


  useEffect(() => {
    fetch('http://localhost:8080/api/jobs')
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching jobs:', err);
        setLoading(false);
      });
  }, []);

  const handleAddNewJob = async (newJobObject) => {
    try {
      const res = await fetch('http://localhost:8080/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJobObject),
      });
      const savedJob = await res.json();
      setJobs((prevJobs) => [savedJob, ...prevJobs]);
    } catch (err) {
      console.error('Error adding job:', err);
    }
  };

  const handleUpdateJob = async (id, updatedJob) => {
    try {
      const res = await fetch(`http://localhost:8080/api/jobs/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedJob),
      });
      const savedJob = await res.json();
      setJobs((prevJobs) =>
        prevJobs.map((job) => (job.id === id ? savedJob : job))
      );
    } catch (err) {
      console.error('Error updating job:', err);
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/jobs/${id}`, {
        method: 'DELETE',
      });
      setJobs((prevJobs) => prevJobs.filter((job) => job.id !== id));
    } catch (err) {
      console.error('Error deleting job:', err);
    }
  };

const displayedJobs = jobs.filter((job) => {
  if (selectedFilter === 'All') return true;
  if (selectedFilter === 'HighPay') {
    return job.pay && (job.pay.includes('$120,000') || job.pay.includes('$100,000'));
  }
  return job.hours && job.hours.toLowerCase().includes(selectedFilter.toLowerCase());
});

  if (loading) {
    return (
      <h3 style={{ textAlign: 'center', fontFamily: 'sans-serif', color: '#666' }}>
        Loading transparent jobs...
      </h3>
    );
  }

  return (
    <>
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <img
          src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgMjAwIiBzdHlsZT0iYmFja2dyb3VuZC1jb2xvcjojMjEyRjNEOyBib3JkZXItcmFkaXVzOjhweDsiPjxjaXJjbGUgY3g9IjIwMCIgY3k9IjEyMCIgcj0iMzAiIGZpbGw9IiNmZmZmZmYiLz48cGF0aCBkPSJNMTUwLDE5MCBDMTUwLDE1MCAyNTAsMTUwIDI1MCwxOTAiIGZpbGw9IiNmZmZmZmYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSIxMDAiIHI9IjM1IiBmaWxsPSIjZmZmZmZmIi8+PHBhdGggZD0iTTI0MCwxOTAgQzI0MCwxNDAgMzYwLDE0MCAzNjAsMTkwIiBmaWxsPSIjZmZmZmZmIi8+PGNpcmNsZSBjeD0iNDAwIiBjeT0iMTIwIiByPSIzMCIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0zNTAsMTkwIEMzNTAsMTUwIDQ1MCwxNTAgNDUwLDE5MCIgZmlsbD0iI2ZmZmZmZiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iI2ZmZmZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VEVBTSBXT1JLUExBQ0U8L3RleHQ+PC9zdmc+"
          alt="Graphic vector illustration of happy employees working together in a dark blue office environment"
          style={{
            width: '100%',
            maxWidth: '500px',
            height: 'auto',
            borderRadius: '8px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            marginBottom: '16px',
          }}
        />
      </div>

      <h1 className="main-title">Application Guru</h1>
      <p className="main-subtitle">
        No longer have to wonder. Upfront details on pay, hours, and expectations.
      </p>

      <div className="filter-btn-container">
        <select
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          className="filter-btn"
          style={{
            backgroundColor: selectedFilter === 'All' ? '#17a2b8' : '#dc3545',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="All">Filter: All Jobs</option>
          <option value="HighPay">High-Paying Roles Only 💰</option>
          <option value="Remote">Remote Only</option>
          <option value="Hybrid">Hybrid Only</option>
          <option value="40 hours">Full-Time (40 hrs)</option>
          <option value="Flexible">Flexible Hours</option>
        </select>
      </div>

      <NewJobForm onAddJob={handleAddNewJob} />
      {displayedJobs.length === 0 ? (
        <p
          style={{
            textAlign: 'center',
            color: '#999',
            fontStyle: 'italic',
            marginTop: '32px',
          }}
        >
          No jobs match this filter criteria right now.
        </p>
      ) : (
        <div>
          {displayedJobs.map((individualJob) => (
            <JobCard
              key={individualJob.id}
              job={individualJob}
              onUpdateJob={handleUpdateJob}
              onDeleteJob={handleDeleteJob}
            />
          ))}
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <header>
        <nav className="navbar">
          <Link to="/" className="navitem">Home</Link>
          <Link to="/about" className="navitem">About Mission</Link>
          <Link to="/tracker" className="navitem">Status Tracker</Link>
        </nav>
      </header>

      <main className="layout-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/tracker" element={<StatusTracker />} />
        </Routes>
      </main>

      <footer style={{ backgroundColor: '#212F3D', color: '#ffffff', textAlign: 'center', padding: '16px', marginTop: '40px', fontSize: '14px', fontFamily: 'sans-serif' }}>
        <p>© 2026 Application Guru. Built for LaunchCode Project Submissions.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
