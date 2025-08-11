// GridViewPage.jsx
// GridViewPage.jsx
"use client";
import React from 'react';
import './conference.css';

const conferences = [
  { month: 'May 2025', count: 6 },
  { month: 'Jun 2025', count: 5 },
  { month: 'Jul 2025', count: 3 },
  { month: 'Aug 2025', count: 4 },
  { month: 'Sep 2025', count: 5 },
];

const GridViewPage = ({ onMonthClick }) => {
  return (
    <div className="grid-view-page">
      <h2>Conference Grid View</h2>
      <div className="conference-grid">
        {conferences.map((conf, idx) => (
          <div
            key={idx}
            className="conference-card"
            onClick={() => onMonthClick(conf.month)}
          >
            <h3>{conf.month}</h3>
            <p>{conf.count} Conferences</p>
          </div>
        ))}
        <div
          className="conference-card view-all"
          onClick={() => onMonthClick('all')}
        >
          View All
        </div>
      </div>
    </div>
  );
};

export default GridViewPage;
