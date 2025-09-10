import React from 'react';
// import './rightsidebarcomponent2.css';
import '../styles/rightsidebarcomponent2.css';
import police from '../asserts/police.svg';
import fire from '../asserts/fire.svg';
import health from '../asserts/health.svg';
import road from '../asserts/road.svg';
import coast from '../asserts/coast.svg';

const speedDials = [
  { label: 'WAPD', icon: police },
  { label: 'Windsor', icon: police },
  { label: 'York PD', icon: police },
  { label: 'Halton PD', icon: police },
  { label: 'HELP', icon: health },
  { label: 'St John', icon: health },
  { label: 'Fire', icon: fire },
  { label: 'Police', icon: police },
  { label: 'Police', icon: coast },
  { label: 'Police', icon: road },
  { label: 'WAPD', icon: police },
  { label: 'Windsor', icon: police },
  // { label: 'York PD', icon: police },
  // { label: 'Halton PD', icon: police },
  // { label: 'HELP', icon: health },
  // { label: 'St John', icon: health },
  // { label: 'Fire', icon: fire },
  // { label: 'Police', icon: police },
  // { label: 'Police', icon: coast },
  // { label: 'Police', icon: road },
];

const RightSidebarcomponent2 = () => {
  return (
    <div className="right-sidebar-container">
      <div className="header">
        <span className="directory-title">▶ Directory</span>
        <input type="text" className="search-bar" placeholder="Search by Dept name" />
      </div>
      
      <div className="TABS">
        <span className="TAB active">Speed Dials</span>
        <span className="TAB">Agencies</span>
        <span className="TAB">Contacts</span>
      </div>

      <div className="badge-container">
        {speedDials.map((item, index) => (
          <div className="badge-card" key={index}>
            <img src={item.icon} alt={item.label} className="badge-icon" />
            <span className="badge-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RightSidebarcomponent2;
