import React from "react";
import "../styles/header.css";
import comtech from "../asserts/comtech.png";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
     <img src={comtech} alt="Comtech"  className="header-logo"/>
        <h2>CHC</h2>
       <div className="psap-name">PSAP-Name</div>
      </div>
      <div className="header-center">
        <h3>Good Morning, Agent Jane Doe</h3>
      </div>
      <div className="header-right">
        <h5>Layouts</h5>
      <button>Default</button>
      <button>View-1</button>
        <button>View-2</button>
        <select>
          <option>select</option>
          <option>View-1</option>
          <option>View-2</option>
        </select>
        <img src="/" alt="User" className="user-profile" />
      </div>
    </header>
  );
};

export default Header;
