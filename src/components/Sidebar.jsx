// 

// 'use client';
// import { useState } from 'react';
// import './navbar.css';

// // Icon components
// const DashboardIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
//   </svg>
// );

// const ConferencesIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
//   </svg>
// );

// const SpeakersIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
//   </svg>
// );

// const SponsorsIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//   </svg>
// );

// const MarketingIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//     <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//   </svg>
// );

// const ReportsIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
//   </svg>
// );

// const SettingsIcon = () => (
//   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//     <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
//   </svg>
// );

// const ChevronDownIcon = () => (
//   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//     <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
//   </svg>
// );

// const SearchIcon = () => (
//   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//   </svg>
// );

// const BellIcon = () => (
//   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.83 2.83l4.24 4.24M14.83 2.83l-4.24 4.24M20.83 12.83l-4.24-4.24M10.83 12.83l4.24-4.24M2.83 12.83l4.24 4.24M12.83 20.83l4.24-4.24M12.83 2.83l-4.24 4.24" />
//   </svg>
// );

// const PowerIcon = () => (
//   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//   </svg>
// );

// const SunIcon = () => (
//   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
//   </svg>
// );

// const Navbar = () => {
//   const [activeItem, setActiveItem] = useState('dashboard');
//   const [marketingOpen, setMarketingOpen] = useState(false);
//   const [settingsOpen, setSettingsOpen] = useState(false);

//   const navItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
//     { id: 'conferences', label: 'Conferences', icon: ConferencesIcon },
//     { id: 'speakers', label: 'Speakers', icon: SpeakersIcon },
//     { id: 'sponsors', label: 'Sponsors', icon: SponsorsIcon },
//     { id: 'marketing', label: 'Marketing', icon: MarketingIcon, hasDropdown: true },
//     { id: 'reports', label: 'Reports', icon: ReportsIcon },
//     { id: 'settings', label: 'Settings', icon: SettingsIcon, hasDropdown: true },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100 navbar-container">
//       {/* Sidebar */}
//       <div className="w-64 bg-gray-800 text-white sidebar">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700">
//           <h1 className="text-xl font-bold mb-1">Scientary Ally Meetings</h1>
//           <p className="text-gray-300 text-sm">Username</p>
//         </div>

//         {/* Navigation Items */}
//         <nav className="mt-6">
//           {navItems.map((item) => (
//             <div key={item.id}>
//               <button
//                 onClick={() => {
//                   if (item.hasDropdown) {
//                     if (item.id === 'marketing') setMarketingOpen(!marketingOpen);
//                     if (item.id === 'settings') setSettingsOpen(!settingsOpen);
//                   } else {
//                     setActiveItem(item.id);
//                   }
//                 }}
//                 className={`w-full flex items-center justify-between px-6 py-3 text-left nav-item ${
//                   activeItem === item.id
//                     ? 'bg-blue-100 text-blue-800 border-l-4 border-blue-500 active'
//                     : 'text-white hover:bg-gray-700'
//                 }`}
//               >
//                 <div className="flex items-center">
//                   <item.icon />
//                   <span className="ml-3">{item.label}</span>
//                 </div>
//                 {item.hasDropdown && (
//                   <ChevronDownIcon />
//                 )}
//               </button>
              
//               {/* Dropdown items for Marketing */}
//               {item.id === 'marketing' && marketingOpen && (
//                 <div className="bg-gray-700 dropdown-content">
//                   <div className="px-6 py-2 text-sm text-gray-300">Marketing Options</div>
//                 </div>
//               )}
              
//               {/* Dropdown items for Settings */}
//               {item.id === 'settings' && settingsOpen && (
//                 <div className="bg-gray-700 dropdown-content">
//                   <div className="px-6 py-2 text-sm text-gray-300">Settings Options</div>
//                 </div>
//               )}
//             </div>
//           ))}
//         </nav>

//         {/* Footer */}
//         <div className="absolute bottom-6 left-6">
//           <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
//             <span className="text-white font-bold">N</span>
//           </div>
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col main-content">
//         {/* Top Navigation Bar */}
//         <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
//           <div className="flex items-center justify-between">
//             {/* Left Section */}
//             <div>
//               <h2 className="text-2xl font-bold text-gray-800">Welcome To Scientary Ally Meetings</h2>
//             </div>

//             {/* Right Section */}
//             <div className="flex items-center space-x-4">
//               {/* Icons */}
//               <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full icon-button">
//                 <SearchIcon />
//               </button>
//               <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full icon-button">
//                 <BellIcon />
//               </button>
//               <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full icon-button">
//                 <PowerIcon />
//               </button>
//               <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full icon-button">
//                 <SunIcon />
//               </button>

//               {/* User Info */}
//               <div className="flex items-center space-x-3 ml-4">
//                 <span className="text-gray-700">Hey, Lavanya Admin</span>
//                 <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center avatar">
//                   <span className="text-white font-bold">L</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="flex-1 p-6">
//           <div className="bg-white rounded-lg shadow p-6">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">Dashboard Content</h3>
//             <p className="text-gray-600">
//               This is the main content area. The navigation system is now complete with both sidebar and top navigation bar.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import './Sidebar.css';
import {
  FaTachometerAlt,
  FaMicrophone,
  FaUsers,
  FaBullhorn,
  FaChartBar,
  FaCog,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa';

export default function Sidebar() {
  const [showMarketingDropdown, setShowMarketingDropdown] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);

  return (
    <div className="sidebar">
      <div className="logo-container">
        <div>
        <h5 className="logo-text">Scientary Ally Meeting</h5>
        {/* <h5>Username</h5> */}
        </div>
        <Image src="/assets/logo.jpg" alt="Logo" width={60} height={40} />
        
      </div>

      <ul className="nav-list">
        <li className="nav-item"><FaTachometerAlt className="icon" /><Link href="/">Dashboard</Link></li>
        <li className="nav-item"><FaMicrophone className="icon" /><Link href="/conferences">Conferences</Link></li>
        <li className="nav-item"><FaUsers className="icon" /><Link href="/speakers">Speakers</Link></li>
        <li className="nav-item"><FaBullhorn className="icon" /><Link href="/sponsors">Sponsors</Link></li>

        {/* Marketing Dropdown */}
        <li className="nav-item" onClick={() => setShowMarketingDropdown(!showMarketingDropdown)}>
          <FaChartBar className="icon" />
          Marketing
          {showMarketingDropdown ? <FaChevronUp className="dropdown-icon" /> : <FaChevronDown className="dropdown-icon" />}
        </li>
        {showMarketingDropdown && (
          <ul className="dropdown-list">
            <li><Link href="/marketing/ads">Ads</Link></li>
            <li><Link href="/marketing/emails">Emails</Link></li>
          </ul>
        )}

        {/* Settings Dropdown */}
        <li className="nav-item" onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}>
          <FaCog className="icon" />
          Settings
          {showSettingsDropdown ? <FaChevronUp className="dropdown-icon" /> : <FaChevronDown className="dropdown-icon" />}
        </li>
        {showSettingsDropdown && (
          <ul className="dropdown-list">
            <li><Link href="/settings/profile">Profile</Link></li>
            <li><Link href="/settings/security">Security</Link></li>
          </ul>
        )}
      </ul>
    </div>
  );
}