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
