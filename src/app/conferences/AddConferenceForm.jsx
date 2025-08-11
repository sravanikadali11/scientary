/* src/app/conference/AddConferenceForm.jsx */
"use client";

import React, { useState } from 'react';
import './AddConferenceForm.css';
import { FaCalendarAlt } from 'react-icons/fa';

const AddConferenceForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    type: '',
    subTopics: '',
    sessions: '',
    description: '',
    sponsors: '',
    organizers: '',
    mediaPartners: '',
    date: '',
    time: '',
    zoomLink: ''
  });

  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('details');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value) newErrors[key] = 'Required';
    });
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      console.log('Submitted:', formData);
      alert("Conference details submitted successfully!");
    }
  };

  return (
    <div className="add-conference-form">
      <h2>Add Conference</h2>

      <div className="tab-buttons">
        <button className={activeTab === 'details' ? 'active' : ''} onClick={() => setActiveTab('details')}>Conference Details</button>
        <button className={activeTab === 'venue' ? 'active' : ''} onClick={() => setActiveTab('venue')}>Venue</button>
      </div>

      <form onSubmit={handleSubmit}>
        {activeTab === 'details' && (
          <div className="form-section">
            <input type="text" name="name" placeholder="Conference Name" onChange={handleChange} />
            {errors.name && <span className="error">{errors.name}</span>}

            <input type="text" name="title" placeholder="Title" onChange={handleChange} />
            {errors.title && <span className="error">{errors.title}</span>}

            <input type="text" name="type" placeholder="Type" onChange={handleChange} />
            {errors.type && <span className="error">{errors.type}</span>}

            <textarea name="subTopics" placeholder="Sub Topics" onChange={handleChange}></textarea>
            {errors.subTopics && <span className="error">{errors.subTopics}</span>}

            <input type="text" name="sessions" placeholder="Sessions" onChange={handleChange} />
            {errors.sessions && <span className="error">{errors.sessions}</span>}

            <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>
            {errors.description && <span className="error">{errors.description}</span>}

            <input type="text" name="sponsors" placeholder="Sponsors" onChange={handleChange} />
            {errors.sponsors && <span className="error">{errors.sponsors}</span>}

            <input type="text" name="organizers" placeholder="Organizers" onChange={handleChange} />
            {errors.organizers && <span className="error">{errors.organizers}</span>}

            <input type="text" name="mediaPartners" placeholder="Media Partners" onChange={handleChange} />
            {errors.mediaPartners && <span className="error">{errors.mediaPartners}</span>}
          </div>
        )}

        {activeTab === 'venue' && (
          <div className="venue-block">
            <h3>Venue</h3>
            <div className="date-time">
              <label className="date-input">
                <FaCalendarAlt className="calendar-icon" />
                <input type="date" name="date" onChange={handleChange} />
              </label>
              {errors.date && <span className="error">{errors.date}</span>}
              <input type="time" name="time" onChange={handleChange} />
              {errors.time && <span className="error">{errors.time}</span>}
            </div>
            <input type="text" name="zoomLink" placeholder="Zoom Link" onChange={handleChange} />
            {errors.zoomLink && <span className="error">{errors.zoomLink}</span>}
          </div>
        )}
         
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddConferenceForm;
