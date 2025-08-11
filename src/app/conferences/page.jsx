

// "use client";
// import React, { useState } from 'react';
// import {
//   FaPlus,
//   FaCalendarAlt,
//   FaListUl,
//   FaTh,
//   FaEdit,
//   FaTrash,
//   FaEye
// } from 'react-icons/fa';
// import './conference.css';
// import AddConferenceForm from './AddConferenceForm';
// import SchedulePage from './SchedulePage';
// import GridViewPage from './GridView';

// const conferenceList = [
//   { date: '23-4-25', name: 'Webinar on Dental Progress', venue: 'Zoom Link' },
//   { date: '15-5-25', name: 'Advanced Dental Implants', venue: 'Zoom Link' },
//   { date: '20-5-25', name: 'Teeth Whitening Techniques', venue: 'Zoom Link' },
//   { date: '05-6-25', name: 'Pediatric Dentistry Updates', venue: 'Zoom Link' },
//   { date: '12-7-25', name: 'Orthodontics Innovations', venue: 'Zoom Link' },
//   { date: '25-8-25', name: 'Cosmetic Dentistry Trends', venue: 'Zoom Link' }
// ];

// const ConferencePage = () => {
//   const [showConferenceForm, setShowConferenceForm] = useState(false);
//   const [showSchedulePage, setShowSchedulePage] = useState(false);
//   const [showGridView, setShowGridView] = useState(false);
//   const [selectedMonth, setSelectedMonth] = useState(null);

//   // Helper: match conference date with month-year
//   const monthMatches = (dateString, monthYear) => {
//     const [day, month, year] = dateString.split('-');
//     const monthNames = [
//       'Jan', 'Feb', 'Mar', 'Apr', 'May',
//       'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
//     ];
//     return `${monthNames[parseInt(month) - 1]} 20${year}` === monthYear;
//   };

//   // Filtered conference list
//   const filteredConferences =
//     selectedMonth && selectedMonth !== 'all'
//       ? conferenceList.filter((conf) =>
//           monthMatches(conf.date, selectedMonth)
//         )
//       : conferenceList;

//   // Handlers
//   const handleToggleConferenceForm = () => {
//     setShowConferenceForm((prev) => !prev);
//     setShowSchedulePage(false);
//     setShowGridView(false);
//     setSelectedMonth(null);
//   };

//   const handleToggleScheduleForm = () => {
//     setShowSchedulePage((prev) => !prev);
//     setShowConferenceForm(false);
//     setShowGridView(false);
//     setSelectedMonth(null);
//   };

//   const handleToggleGridView = () => {
//     setShowGridView((prev) => !prev);
//     setShowConferenceForm(false);
//     setShowSchedulePage(false);
//     setSelectedMonth(null);
//   };

//   const handleMonthClick = (month) => {
//     setSelectedMonth(month);
//     setShowGridView(false);
//   };

//   const handleView = (conf) => {
//     alert(`Viewing conference: ${conf.name} on ${conf.date}`);
//   };

//   const handleEdit = (conf) => {
//     alert(`Editing conference: ${conf.name}`);
//     setShowConferenceForm(true);
//     setShowSchedulePage(false);
//     setShowGridView(false);
//   };

//   const handleDelete = (index) => {
//     if (window.confirm('Are you sure you want to delete this conference?')) {
//       alert(`Deleted conference at index ${index}`);
//     }
//   };

//   return (
//     <div className="conference-page">
//       {/* Header */}
//       <div className="conference-header">
//         <div className="left-buttons">
//           <button className="btn btn-add" onClick={handleToggleConferenceForm}>
//             <FaPlus /> {showConferenceForm ? 'Close Form' : 'Add Conference'}
//           </button>

//           <button className="btn btn-schedule" onClick={handleToggleScheduleForm}>
//             <FaCalendarAlt /> {showSchedulePage ? 'Close Schedule' : 'Schedule'}
//           </button>
//         </div>
//         <div className="view-icons">
//           {/* <FaListUl
//             className={`view-icon ${
//               !showConferenceForm && !showSchedulePage && !showGridView
//                 ? 'active'
//                 : ''
//             }`}
//             title="List View"
//           /> */}

//            <FaListUl
//     className={`view-icon ${
//       !showConferenceForm && !showSchedulePage && !showGridView ? 'active' : ''
//     }`}
//     title="List View"
//     onClick={() => {
//       setShowConferenceForm(false);
//       setShowSchedulePage(false);
//       setShowGridView(false);
//       setSelectedMonth(null);
//     }}
  
    
//   />

//   <FaCalendarAlt
//     className={`view-icon ${showSchedulePage ? 'active' : ''}`}
//     title="Schedule View"
//     onClick={handleToggleScheduleForm}
//   />

//   {/* Grid Icon */}
//   <FaTh
//     className={`view-icon ${showGridView ? 'active' : ''}`}
//     title="Grid View"
//     onClick={handleToggleGridView}
//   />
//           {/* <FaCalendarAlt className="view-icon" />
//           <FaTh className="view-icon" onClick={handleToggleGridView} /> */}
//         </div>
//       </div>

//       {/* Pages */}
//       {showConferenceForm && <AddConferenceForm />}
//       {showSchedulePage && <SchedulePage />}
//       {showGridView && <GridViewPage onMonthClick={handleMonthClick} />}

//       {/* Conference List */}
//       {!showConferenceForm && !showSchedulePage && !showGridView && (
//         <>
//           {selectedMonth && (
//             <div className="list-header">
//               <h3>Showing: {selectedMonth}</h3>
//               <button
//                 className="btn btn-back"
//                 onClick={() => setShowGridView(true)}
//               >
//                 Back to Grid
//               </button>
//             </div>
//           )}

//           <div className="conference-table">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Conference Name</th>
//                   <th>Venue</th>
//                   <th>Action</th>
//                   <th></th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredConferences.map((conf, index) => (
//                   <tr key={index}>
//                     <td>{conf.date}</td>
//                     <td>{conf.name}</td>
//                     <td>{conf.venue}</td>
//                     <td className="icons">
//                       <FaEye
//                         style={{ color: 'green', cursor: 'pointer' }}
//                         onClick={() => handleView(conf)}
//                         title="View"
//                       />
//                       <FaEdit
//                         style={{
//                           color: 'orange',
//                           cursor: 'pointer',
//                           marginLeft: 10
//                         }}
//                         onClick={() => handleEdit(conf)}
//                         title="Edit"
//                       />
//                       <FaTrash
//                         style={{
//                           color: 'red',
//                           cursor: 'pointer',
//                           marginLeft: 10
//                         }}
//                         onClick={() => handleDelete(index)}
//                         title="Delete"
//                       />
//                     </td>
//                     <td
//                       className="details-link"
//                       style={{ cursor: 'pointer', color: 'blue' }}
//                     >
//                       Details
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default ConferencePage;


"use client";
import React, { useState } from "react";
import {
  FaPlus,
  FaCalendarAlt,
  FaListUl,
  FaTh,
  FaEdit,
  FaTrash,
  FaEye
} from "react-icons/fa";
import "./conference.css";
import AddConferenceForm from "./AddConferenceForm";
import SchedulePage from "./SchedulePage";
import GridViewPage from "./GridView";

// initial sample data
const initialConferences = [
  { id: "c1", date: "23-04-25", name: "Webinar on Dental Progress", venue: "Zoom Link" },
  { id: "c2", date: "15-05-25", name: "Advanced Dental Implants", venue: "Zoom Link" },
  { id: "c3", date: "20-05-25", name: "Teeth Whitening Techniques", venue: "Zoom Link" }
];

export default function ConferencePage() {
  const [conferences, setConferences] = useState(initialConferences);
  const [showConferenceForm, setShowConferenceForm] = useState(false);
  const [showSchedulePage, setShowSchedulePage] = useState(false);
  const [showGridView, setShowGridView] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [editIndex, setEditIndex] = useState(null); // index of item being edited (or null)

  // DEBUG: show current conferences in console
  // console.log("Conferences state:", conferences);

  // Add or update a conference
  const addOrUpdateConference = (confData) => {
    console.log("addOrUpdateConference called with:", confData);
    // If confData has id that matches existing, update
    if (confData.id) {
      setConferences((prev) => {
        const idx = prev.findIndex((c) => c.id === confData.id);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = confData;
          return copy;
        }
        // if id provided but not found, append
        return [...prev, confData];
      });
    } else {
      // create id and add
      const withId = { ...confData, id: Date.now().toString() };
      setConferences((prev) => [...prev, withId]);
    }
    setShowConferenceForm(false);
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    if (!window.confirm("Are you sure you want to delete this conference?")) return;
    setConferences((prev) => prev.filter((_, i) => i !== index));
  };

  const handleView = (conf) => {
    alert(`Viewing: ${conf.name}\nDate: ${conf.date}\nVenue: ${conf.venue}`);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setShowConferenceForm(true);
    setShowSchedulePage(false);
    setShowGridView(false);
  };

  const monthMatches = (dateString, monthYear) => {
    // expecting dateString like '23-04-25' or '23-4-25' or '2025-04-23' - normalize
    const parts = dateString.includes("-") ? dateString.split("-") : [];
    if (parts.length < 3) return false;
    // try to parse month and year
    let month = parts[1].padStart(2, "0");
    let year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
    const monthNames = [
      "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"
    ];
    return `${monthNames[parseInt(month, 10) - 1]} ${year}` === monthYear;
  };

  const filteredConferences =
    selectedMonth && selectedMonth !== "all"
      ? conferences.filter((conf) => monthMatches(conf.date, selectedMonth))
      : conferences;

  return (
    <div className="conference-page">
      <div className="conference-header">
        <div className="left-buttons">
          <button
            className="btn btn-add"
            onClick={() => { setShowConferenceForm((p) => !p); setShowSchedulePage(false); setShowGridView(false); setEditIndex(null); }}
          >
            <FaPlus /> {showConferenceForm ? "Close Form" : "Add Conference"}
          </button>

          <button
            className="btn btn-schedule"
            onClick={() => { setShowSchedulePage((p) => !p); setShowConferenceForm(false); setShowGridView(false); setEditIndex(null); }}
          >
            <FaCalendarAlt /> {showSchedulePage ? "Close Schedule" : "Schedule"}
          </button>
        </div>

        <div className="view-icons">
          <FaListUl
            className={`view-icon ${!showConferenceForm && !showSchedulePage && !showGridView ? "active" : ""}`}
            title="List View"
            onClick={() => { setShowConferenceForm(false); setShowSchedulePage(false); setShowGridView(false); setSelectedMonth(null); setEditIndex(null); }}
          />
          <FaCalendarAlt
            className={`view-icon ${showSchedulePage ? "active" : ""}`}
            title="Schedule View"
            onClick={() => { setShowSchedulePage((p) => !p); setShowConferenceForm(false); setShowGridView(false); setEditIndex(null); }}
          />
          <FaTh
            className={`view-icon ${showGridView ? "active" : ""}`}
            title="Grid View"
            onClick={() => { setShowGridView((p) => !p); setShowConferenceForm(false); setShowSchedulePage(false); setEditIndex(null); }}
          />
        </div>
      </div>

      {/* Pages */}
      {showConferenceForm && (
        <AddConferenceForm
          onSave={addOrUpdateConference}
          editData={editIndex !== null ? conferences[editIndex] : null}
          onCancel={() => { setShowConferenceForm(false); setEditIndex(null); }}
        />
      )}

      {showSchedulePage && <SchedulePage />}
      {showGridView && <GridViewPage onMonthClick={(m) => { setSelectedMonth(m); setShowGridView(false); }} />}

      {/* Conference list (default) */}
      {!showConferenceForm && !showSchedulePage && !showGridView && (
        <>
          {selectedMonth && (
            <div className="list-header">
              <h3>Showing: {selectedMonth}</h3>
              <button className="btn btn-back" onClick={() => setShowGridView(true)}>Back to Grid</button>
            </div>
          )}

          <div className="conference-table">
            <table>
              <thead>
                <tr><th>Date</th><th>Conference Name</th><th>Venue</th><th>Action</th><th></th></tr>
              </thead>
              <tbody>
                {filteredConferences.map((conf, index) => (
                  <tr key={conf.id || index}>
                    <td>{conf.date}</td>
                    <td>{conf.name}</td>
                    <td>{conf.venue}</td>
                    <td className="icons">
                      <FaEye style={{ color: "green", cursor: "pointer" }} onClick={() => handleView(conf)} title="View" />
                      <FaEdit style={{ color: "orange", cursor: "pointer", marginLeft: 10 }} onClick={() => handleEdit(index)} title="Edit" />
                      <FaTrash style={{ color: "red", cursor: "pointer", marginLeft: 10 }} onClick={() => handleDelete(index)} title="Delete" />
                    </td>
                    <td style={{ cursor: "pointer", color: "blue" }}>Details</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Temporary debug dump - remove in production */}
      {/* <pre style={{ background: "#f4f4f4", padding: 10 }}>{JSON.stringify(conferences, null, 2)}</pre> */}
    </div>
  );
}
