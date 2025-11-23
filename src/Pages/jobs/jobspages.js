// src/Pages/Jobs/JobsPage.js
import React from 'react';
import { FiBriefcase, FiExternalLink, FiDollarSign, FiMapPin, FiCalendar } from 'react-icons/fi';

const JobsPage = () => {
  // YE JOBS DATA STATIC HAI — backend se bhi le sakta hai baad mein
  const jobs = [
    {
      companyName: "Google",
      role: "Software Engineer Intern",
      ctc: "80K - 1.2L/month",
      location: "Bangalore / Hybrid",
      applyLink: "https://careers.google.com/jobs/results/",
      deadline: "15 Jan 2026"
    },
    {
      companyName: "Microsoft",
      role: "SDE Intern 2026",
      ctc: "85K/month",
      location: "Hyderabad",
      applyLink: "https://careers.microsoft.com/students/us/en",
      deadline: "10 Jan 2026"
    },
    {
      companyName: "Goldman Sachs",
      role: "Summer Analyst 2026",
      ctc: "1.2L/month + Bonus",
      location: "Bangalore",
      applyLink: "https://www.goldmansachs.com/careers/students/programs/india",
      deadline: "31 Dec 2025"
    },
    {
      companyName: "Atlassian",
      role: "Software Engineer Intern",
      ctc: "1L+/month",
      location: "Remote",
      applyLink: "https://www.atlassian.com/company/careers/students",
      deadline: "20 Jan 2026"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1e1b4b 100%)',
      color: '#e0e7ff',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', sans-serif"
    }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontSize: '56px',
            fontWeight: '900',
            background: 'linear-gradient(to right, #8b5cf6, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 16px 0'
          }}>
            Jobs & Placements
          </h1>
          <p style={{ fontSize: '22px', color: '#94a3b8' }}>
            Latest Off-Campus & On-Campus Opportunities for You
          </p>
        </div>

        {/* Jobs Grid */}
        <div style={{
          display: 'grid',
          gap: '32px',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))'
        }}>
          {jobs.map((job, index) => (
            <div key={index} style={{
              background: 'rgba(30, 27, 75, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '28px',
              padding: '32px',
              border: '2px solid rgba(139, 92, 246, 0.4)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
              transition: 'all 0.4s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-12px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <FiBriefcase size={36} color="#a78bfa" />
                <div>
                  <h3 style={{ margin: 0, fontSize: '26px', color: '#c4b5fd' }}>{job.companyName}</h3>
                  <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '15px' }}>Full Time • Internship</p>
                </div>
              </div>

              <h4 style={{ fontSize: '22px', color: '#e0e7ff', margin: '16px 0' }}>{job.role}</h4>

              <div style={{ margin: '20px 0', color: '#94a3b8', fontSize: '16px', lineHeight: '1.8' }}>
                <div><FiDollarSign style={{ marginRight: '8px' }} /> <strong>{job.ctc}</strong></div>
                <div><FiMapPin style={{ marginRight: '8px' }} /> {job.location}</div>
                {job.deadline && <div><FiCalendar style={{ marginRight: '8px' }} /> Apply before: {job.deadline}</div>}
              </div>

              <a href={job.applyLink} target="_blank" rel="noreferrer"
                style={{
                  display: 'block',
                  padding: '16px',
                  background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                  color: 'white',
                  textAlign: 'center',
                  borderRadius: '50px',
                  fontWeight: '800',
                  fontSize: '18px',
                  textDecoration: 'none',
                  marginTop: '20px',
                  boxShadow: '0 10px 30px rgba(139,92,246,0.4)'
                }}
              >
                Apply Now <FiExternalLink style={{ marginLeft: '10px' }} />
              </a>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px', color: '#64748b' }}>
          <p style={{ fontSize: '18px' }}>More opportunities coming soon!</p>
        </div>
      </div>
    </div>
  );
};

export default JobsPage;