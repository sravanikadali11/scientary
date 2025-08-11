// 'use client';

// import { useState, useEffect } from 'react';
// import './speakers.css'; // Import CSS file

// export default function SpeakersPage() {
//   const [speakers, setSpeakers] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [name, setName] = useState('');
//   const [assignedConferences, setAssignedConferences] = useState('');

//   useEffect(() => {
//     fetch('/api/speakers')
//       .then((res) => res.json())
//       .then((data) => setSpeakers(data));
//   }, []);

//   const handleAddSpeaker = async (e) => {
//     e.preventDefault();

//     const res = await fetch('/api/speakers', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name, assignedConferences: parseInt(assignedConferences) }),
//     });

//     const newSpeaker = await res.json();
//     setSpeakers((prev) => [...prev, newSpeaker]);

//     setName('');
//     setAssignedConferences('');
//     setShowForm(false);
//   };

//   return (
//     <div className="speakers-container">
//       <button className="add-btn" onClick={() => setShowForm(!showForm)}>
//         + Add New Speakers
//       </button>

//       {showForm && (
//         <form className="add-form" onSubmit={handleAddSpeaker}>
//           <div className="form-group">
//             <label>Speaker Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//              <label>Email Address</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//              <label>Speaker Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//              <label>Speaker Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Assigned Conferences</label>
//             <input
//               type="number"
//               value={assignedConferences}
//               onChange={(e) => setAssignedConferences(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="save-btn">
//             Save Speaker
//           </button>
//         </form>
//       )}

//       <table className="speakers-table">
//         <thead>
//           <tr>
//             <th>S.No</th>
//             <th>Speaker Name</th>
//             <th>Assigned Conferences</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {speakers.map((speaker, index) => (
//             <tr key={speaker.id}>
//               <td>{index + 1}</td>
//               <td>{speaker.name}</td>
//               <td>{speaker.assignedConferences}</td>
//               <td className="action-buttons">
//                 <button className="view-btn">View</button>
//                 <button className="edit-btn">Edit</button>
//                 <button className="remove-btn">Remove</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import {
  FaEdit,
  FaTrash,
  FaEye
} from 'react-icons/fa';
import AddSpeakerForm from "./AddSpeakerForm";
import "./speakers.css";

export default function SpeakersPage() {
  const [speakers, setSpeakers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedSpeaker, setSelectedSpeaker] = useState(null); // for edit
  const [viewSpeaker, setViewSpeaker] = useState(null); // for view

  const fetchSpeakers = async () => {
    const res = await fetch("/api/speakers");
    const data = await res.json();
    setSpeakers(data);
  };

  useEffect(() => {
    fetchSpeakers();
  }, []);

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this speaker?')) {
      alert(`Deleted speaker at index ${index}`);
      // Here you can call API to delete
    }
  };

  const handleView = (speaker) => {
    setViewSpeaker(speaker);
  };

  const handleEdit = (speaker) => {
    setSelectedSpeaker(speaker);
    setShowForm(true);
  };

  const handleCloseView = () => {
    setViewSpeaker(null);
  };

  return (
    <div className="speakers-container">
      <h1>Speakers</h1>
      <button
        className="add-btn"
        onClick={() => {
          setShowForm(!showForm);
          setSelectedSpeaker(null); // clear edit mode when adding new
        }}
      >
        {showForm ? "Cancel" : "Add Speaker"}
      </button>

      {showForm && (
        <AddSpeakerForm
          onSpeakerAdded={fetchSpeakers}
          editData={selectedSpeaker} // pass data for editing
        />
      )}

      <table className="speakers-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Title</th>
            <th>Session</th>
            <th>Date/Time</th>
            <th>Conference</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {speakers.map((spk, index) => (
            <tr key={index}>
              <td>{spk.name}</td>
              <td>{spk.title}</td>
              <td>{spk.sessionTitle}</td>
              <td>{spk.dateTime}</td>
              <td>{spk.conferenceNumber}</td>
              <td className="icons">
                <FaEye
                  style={{ color: 'green', cursor: 'pointer' }}
                  onClick={() => handleView(spk)}
                  title="View"
                />
                <FaEdit
                  style={{
                    color: 'orange',
                    cursor: 'pointer',
                    marginLeft: 10
                  }}
                  onClick={() => handleEdit(spk)}
                  title="Edit"
                />
                <FaTrash
                  style={{
                    color: 'red',
                    cursor: 'pointer',
                    marginLeft: 10
                  }}
                  onClick={() => handleDelete(index)}
                  title="Delete"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* View Popup */}
      {viewSpeaker && (
        <div className="view-modal">
          <div className="view-content">
            <h2>Speaker Details</h2>
            <p><b>Name:</b> {viewSpeaker.name}</p>
            <p><b>Title:</b> {viewSpeaker.title}</p>
            <p><b>Session:</b> {viewSpeaker.sessionTitle}</p>
            <p><b>Date/Time:</b> {viewSpeaker.dateTime}</p>
            <p><b>Conference:</b> {viewSpeaker.conferenceNumber}</p>
            <button onClick={handleCloseView}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
