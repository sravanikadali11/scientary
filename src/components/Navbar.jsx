
"use client";

import React, { useState } from 'react';
import './Navbar.css';
import { FaSearch, FaBell, FaPowerOff, FaUserCircle } from 'react-icons/fa';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Function to convert path into breadcrumb style title
  const getPageTitle = () => {
    const path = pathname.split('/').filter(Boolean); // split & remove empty parts

    if (path.length === 0) return 'Dashboard'; // homepage
    if (path.length === 1) {
      if (path[0] === 'conferences') return 'Conferences';
      return capitalize(path[0]);
    }
    if (path.length === 2) {
      return `${capitalize(path[0])} > ${capitalize(path[1])}`;
    }

    // For deeper paths
    return path.map(capitalize).join(' > ');
  };

  const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

  return (
    <div className="navbar">
      <h1 className="navbar-title">{getPageTitle()}</h1>

      <div className="navbar-actions">
        <FaSearch className="icon" />
        <FaBell className="icon" />
        <FaPowerOff className="icon" />
        <div className="profile" onClick={() => setDropdownOpen(!dropdownOpen)}>
          <FaUserCircle className="icon profile-icon" />
          {dropdownOpen && (
            <div className="dropdown">
              <p>Profile</p>
              <p>Logout</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
