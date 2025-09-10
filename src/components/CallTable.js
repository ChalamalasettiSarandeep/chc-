import React from "react";
import { FaPhoneAlt, FaMobileAlt } from "react-icons/fa";
import { MdTextsms } from "react-icons/md";
import { IoMdChatbubbles } from "react-icons/io";
import { IoIosLock } from "react-icons/io";

import "../styles/CallTable.css";

const CallTable = () => {
  return (
    <div className="call-table-container">
      {/* Header Tabs */}
      <div className="table-header">
        <div className="tab active">All Current Calls</div>
        <div className="tab">Emergency</div>
        <div className="tab">Admin</div>
        <div className="tab">Call History</div>
        <button className="pickup-btn">Pick up</button>
        <IoIosLock className="lock-icon" />
      </div>

      {/* Table */}
      <table className="call-table">
        <thead>
          <tr className="header-row">
            <th>Call Type</th>
            <th>Start Time</th>
            <th>Time in Call</th>
            <th>Call Back #</th>
            <th>Hold Time</th>
            <th>Caller Status</th>
            <th>Call Status</th>
            <th>Caller Location</th>
            <th>Abn #</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><FaPhoneAlt className="call-icon" /> Emergency</td>
            <td>11:15:42 AM</td>
            <td>00:35 sec</td>
            <td>+1-312-555-789</td>
            <td>00:35 sec</td>
            <td className="connected">Connected</td>
            <td className="ringing">Ringing</td>
            <td>102 Baker St, Chicago, IL</td>
            <td>1</td>
          </tr>
          <tr>
            <td><FaPhoneAlt className="call-icon" /> Emergency</td>
            <td>11:15:42 AM</td>
            <td>00:35 sec</td>
            <td>+1-312-555-789</td>
            <td>00:35 sec</td>
            <td className="connected">Connected</td>
            <td className="ringing">Ringing</td>
            <td>102 Baker St, Chicago, IL</td>
            <td>1</td>
          </tr>
          <tr>
            <td><FaMobileAlt className="call-icon" /> Emergency</td>
            <td>11:15:42 AM</td>
            <td>00:35 sec</td>
            <td>+1-312-555-789</td>
            <td>--</td>
            <td className="abandoned">Abandoned</td>
            <td className="active">Active</td>
            <td>102 Baker St, Chicago, IL</td>
            <td>2</td>
          </tr>
          <tr className="highlighted-row">
            <td><MdTextsms className="call-icon" /> Text to 9-1-1</td>
            <td>11:15:42 AM</td>
            <td>00:35 sec</td>
            <td>+1-312-555-789</td>
            <td>00:35 sec</td>
            <td className="disconnected">Disconnected</td>
            <td className="on-hold">On hold</td>
            <td>102 Baker St, Chicago, IL</td>
            <td>0</td>
          </tr>
          <tr>
            <td><IoMdChatbubbles className="call-icon" /> RTT</td>
            <td>11:15:42 AM</td>
            <td>00:35 sec</td>
            <td>+1-312-555-789</td>
            <td>00:35 sec</td>
            <td className="on-hold">On hold</td>
            <td className="queued">Queued</td>
            <td>102 Baker St, Chicago, IL</td>
            <td>0</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CallTable;
    