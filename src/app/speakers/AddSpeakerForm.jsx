"use client";
import { useState } from "react";
import "./speakers.css";

export default function AddSpeakerForm({ onSpeakerAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    title: "",
    linkedin: "",
    photo: "",
    sessionTitle: "",
    dateTime: "",
    conferenceNumber: ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0].name : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/speakers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    onSpeakerAdded();
    setFormData({
      name: "",
      email: "",
      phone: "",
      title: "",
      linkedin: "",
      photo: "",
      sessionTitle: "",
      dateTime: "",
      conferenceNumber: ""
    });
  };

  return (
    <form className="speaker-form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Speaker Name" value={formData.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
      <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
      <input name="title" placeholder="Professional Title" value={formData.title} onChange={handleChange} />
      <input name="linkedin" placeholder="LinkedIn Profile" value={formData.linkedin} onChange={handleChange} />
      <input name="photo" type="file" accept="image/*" onChange={handleChange} />
      <input name="sessionTitle" placeholder="Session Title" value={formData.sessionTitle} onChange={handleChange} />
      <input name="dateTime" type="datetime-local" value={formData.dateTime} onChange={handleChange} />
      <select name="conferenceNumber" value={formData.conferenceNumber} onChange={handleChange}>
        <option value="">Select Conference</option>
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>{num}</option>
        ))}
      </select>
      <button type="submit">Save Speaker</button>
    </form>
  );
}
