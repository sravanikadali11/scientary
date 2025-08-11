"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import AddSponsorForm from "./AddSponsorForm";
import "./sponsor.css";

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedSponsor, setSelectedSponsor] = useState(null); // for edit
  const [viewSponsor, setViewSponsor] = useState(null); // for view

  const fetchSponsors = async () => {
    try {
      const res = await fetch("/api/sponsors"); // ✅ changed endpoint
      if (!res.ok) throw new Error("Failed to fetch sponsors");
      const data = await res.json();
      setSponsors(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSponsors();
  }, []);

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this sponsor?")) {
      alert(`Deleted sponsor at index ${index}`);
      // TODO: call API to delete sponsor
    }
  };

  const handleView = (sponsor) => {
    setViewSponsor(sponsor);
  };

  const handleEdit = (sponsor) => {
    setSelectedSponsor(sponsor);
    setShowForm(true);
  };

  const handleCloseView = () => {
    setViewSponsor(null);
  };

  return (
    <div className="sponsors-container">
      <h1>Sponsors</h1>
      <button
        className="add-btn"
        onClick={() => {
          setShowForm(!showForm);
          setSelectedSponsor(null); // clear edit mode when adding new
        }}
      >
        {showForm ? "Cancel" : "Add Sponsor"}
      </button>

      {showForm && (
        <AddSponsorForm
          onSponsorAdded={fetchSponsors}
          editData={selectedSponsor} // pass data for editing
        />
      )}

      <table className="sponsors-table">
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
          {sponsors.map((spk, index) => (
            <tr key={index}>
              <td>{spk.name}</td> {/* ✅ fixed variable */}
              <td>{spk.title}</td>
              <td>{spk.sessionTitle}</td>
              <td>{spk.dateTime}</td>
              <td>{spk.conferenceNumber}</td>
              <td className="icons">
  <FaEye
    style={{ color: 'green', cursor: 'pointer', marginRight: 10 }}
    onClick={() => handleView(spk)}
    title="View"
  />
  <FaEdit
    style={{ color: 'orange', cursor: 'pointer', marginRight: 10 }}
    onClick={() => handleEdit(spk)}
    title="Edit"
  />
  <FaTrash
    style={{ color: 'red', cursor: 'pointer' }}
    onClick={() => handleDelete(index)}
    title="Delete"
  />
</td>

            </tr>
          ))}
        </tbody>
      </table>

      {/* View Popup */}
      {viewSponsor && (
        <div className="view-modal">
          <div className="view-content">
            <h2>Sponsor Details</h2>
            <p>
              <b>Name:</b> {viewSponsor.name}
            </p>
            <p>
              <b>Title:</b> {viewSponsor.title}
            </p>
            <p>
              <b>Session:</b> {viewSponsor.sessionTitle}
            </p>
            <p>
              <b>Date/Time:</b> {viewSponsor.dateTime}
            </p>
            <p>
              <b>Conference:</b> {viewSponsor.conferenceNumber}
            </p>
            <button onClick={handleCloseView}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
