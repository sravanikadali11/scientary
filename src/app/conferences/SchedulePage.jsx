'use client';
import React, { useState } from 'react';
import Head from 'next/head';
import { FaListUl, FaCalendarAlt, FaEye, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import './schedule.css';

export default function SchedulePage() {
  const [monthFilter, setMonthFilter] = useState('All');
  const [conferences, setConferences] = useState([
    { date: '21-22,Aug,2025', name: 'International Webinar on Dental Congress', venue: 'Zoom Link' },
    { date: '14-15,Jun,2025', name: 'Global Webinar on Computer Science and Engineering', venue: 'Zoom Link' },
    { date: '24-25,May,2025', name: 'International Summit on Laser Optics and Photonics', venue: 'Zoom Link' },
    { date: '29-30,May,2025', name: 'World Congress on Nano Technology and Nano Materials', venue: 'Zoom Link' },
    { date: '26-27,May,2025', name: 'International Summit on Physics', venue: 'Zoom Link' },
    { date: '26-27,Jun,2025', name: 'World Congress on Nursing and Health Care', venue: 'Zoom Link' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newConference, setNewConference] = useState({ date: '', name: '', venue: '' });

  const filteredConferences =
    monthFilter === 'All'
      ? conferences
      : conferences.filter((conf) => conf.date.includes(monthFilter));

  const months = ['May 2025', 'Jun 2025', 'Jul 2025', 'Aug 2025', 'Sep 2025', 'Oct 2025'];

  const handleAddConference = () => {
    setConferences([...conferences, newConference]);
    setNewConference({ date: '', name: '', venue: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="schedule-page">
      {/* ✅ Custom Page Title */}
      <Head>
        <title>Conference &gt; Schedule</title>
      </Head>

      <div className="header">
        <h2>List Of Conferences</h2>
        {/* <div className="icons">
          <FaListUl className="icon" />
          <FaCalendarAlt className="icon" />
        </div> */}
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          <FaPlus /> Add Schedule
        </button>
      </div>

      {/* Month filter buttons */}
      <div className="month-buttons">
        {months.map((month) => (
          <button
            key={month}
            className={`month-btn ${monthFilter === month.split(' ')[0] ? 'active' : ''}`}
            onClick={() => setMonthFilter(month.split(' ')[0])}
          >
            {month}
          </button>
        ))}
        <button
          className={`month-btn ${monthFilter === 'All' ? 'active' : ''}`}
          onClick={() => setMonthFilter('All')}
        >
          All
        </button>
      </div>

      {/* Conference Table */}
      <table className="conference-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Conference Name</th>
            <th>Venue</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredConferences.map((conf, index) => (
            <tr key={index}>
              <td>{conf.date}</td>
              <td>{conf.name}</td>
              <td>{conf.venue}</td>
              <td className="actions">
                <FaEye className="view" />
                <FaEdit className="edit" />
                <FaTrash className="delete" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Schedule Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Schedule</h3>
            <input
              type="text"
              placeholder="Date"
              value={newConference.date}
              onChange={(e) => setNewConference({ ...newConference, date: e.target.value })}
            />
            <input
              type="text"
              placeholder="Conference Name"
              value={newConference.name}
              onChange={(e) => setNewConference({ ...newConference, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Venue"
              value={newConference.venue}
              onChange={(e) => setNewConference({ ...newConference, venue: e.target.value })}
            />
            <div className="modal-actions">
              <button onClick={handleAddConference}>Save</button>
              <button onClick={() => setIsModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



