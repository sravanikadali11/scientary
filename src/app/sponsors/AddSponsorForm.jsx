"use client";
import { useState } from "react";
import "./sponsor.css";

export default function AddSponsorForm({ onSponsorAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    title: "",
    photo: "",
    contactperson: "",
    website: "",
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
    await fetch("/api/sponsors", { // ✅ fixed endpoint
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    onSponsorAdded(); // ✅ fixed prop name
    setFormData({
      name: "",
      email: "",
      phone: "",
      title: "",
      photo: "",
      contactperson: "",
      website: "",
      conferenceNumber: ""
    });
  };

  return (
    <form className="sponsor-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Sponsor Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <input
        name="title"
        placeholder="Sponsor Title / Role"
        value={formData.title}
        onChange={handleChange}
      />
      <input
        name="photo"
        type="file"
        accept="image/*"
        onChange={handleChange}
      />
      <input
        name="contactperson"
        placeholder="Contact Person Name"
        value={formData.contactperson}
        onChange={handleChange}
      />
      <input
        name="website"
        placeholder="Website"
        value={formData.website}
        onChange={handleChange}
      />
      <select
        name="conferenceNumber"
        value={formData.conferenceNumber}
        onChange={handleChange}
      >
        <option value="">Select Conference</option>
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
      <button type="submit">Save Sponsor</button>
    </form>
  );
}
