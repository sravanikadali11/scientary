// 'use client';
// import React from 'react';
// import { useRouter } from 'next/navigation';
// import { FaTimes } from 'react-icons/fa';
// import './conference.css';

// const ConferenceGridView = ({ conferences, onClose }) => {
//   const router = useRouter();

//   const handleCardClick = (month) => {
//     router.push(`/conference/${month}`);
//   };

//   return (
//     <div className="grid-popup">
//       <div className="grid-popup-content">
//         <button className="close-btn" onClick={onClose}>
//           <FaTimes />
//         </button>
//         <h2>Conference Grid View</h2>
//         <div className="conference-grid">
//           {conferences.map((conf, idx) => (
//             <div
//               key={idx}
//               className="conference-card"
//               onClick={() => handleCardClick(conf.month)}
//               style={{ cursor: 'pointer' }}
//             >
//               <h3>{conf.month}</h3>
//               <p>{conf.count} Conferences</p>
//             </div>
//           ))}

//           <div
//             className="conference-card view-all"
//             onClick={() => router.push('/conference')}
//             style={{ cursor: 'pointer' }}
//           >
//             View All
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConferenceGridView;


'use client';
import { useRouter } from 'next/navigation';

const ConferenceGridView = ({ conferences, onClose }) => {
  const router = useRouter();

  const handleCardClick = (month) => {
    router.push(`/conference/${month}`);
  };

  return (
    <div className="grid-popup">
      <div className="grid-popup-content">
        <button onClick={onClose}>Close</button>
        <div className="conference-grid">
          {conferences.map((conf, idx) => (
            <div
              key={idx}
              className="conference-card"
              onClick={() => handleCardClick(conf.month)}
              style={{ cursor: 'pointer' }}
            >
              <h3>{conf.month}</h3>
              <p>{conf.count} Conferences</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConferenceGridView;
