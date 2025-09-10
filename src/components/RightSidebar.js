// import React from "react";
// import "../styles/rightsidebar.css";

// const RightSidebar = () => {
//   return (
//     <div className="right-sidebar">
//       <div className="caller-info">
//         <h3>John Smith (505-812456)</h3>
//         <p>Status: Connected</p>
//       </div>
//       <div className="search-bar">
//         <input type="text" placeholder="Search by Dept name" />
//       </div>
//       <div className="speed-dials">
//         <h4>Speed Dials</h4>
//         <div className="speed-dial-grid">
//           <button>Police</button>
//           <button>Fire</button>
//           <button>Medical</button>
//           <button>Road Asst</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RightSidebar;


// import React from "react";
// import "../styles/rightsidebar.css";
// import answer from '../asserts/answer.svg';
// import mute from '../asserts/mute.svg';
// import hold from '../asserts/hold.svg';
// import privacy from '../asserts/privacy.svg';
// import join from '../asserts/join.svg';
// import textcall from '../asserts/textcall.svg';
// import callback from '../asserts/callback.svg';
// import placecall from '../asserts/placecall.svg';
// import release from '../asserts/release.svg';
// import videolink from '../asserts/videolink.svg';

// const RightSidebar = () => {
//   return (
//     <div className="callerdetails">
//       <div className="caller-info">
//       <div className="image-row">
//         <div className="image-container answer">
//           <div className="image-item">
//             <img src={answer} width={35} height={35} alt="answer" />
//           </div>
//           <p>Answer</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={mute} alt="mute" width={35} height={35} />
//           </div>
//           <p>Mute</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={hold} alt="hold" width={35} height={35} />
//           </div>
//           <p>Hold</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={privacy} alt="privacy" width={35} height={35} />
//           </div>
//           <p>Privacy</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={join} alt="join" width={35} height={35} />
//           </div>
//           <p>Join</p>
//         </div>
//       </div>

//       <div className="image-row">
//         <div className="image-container">
//           <div className="image-item">
//             <img src={textcall} alt="textcall" width={35} height={35} />
//           </div>
//           <p>Text Call</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={callback} alt="callback" width={35} height={35} />
//           </div>
//           <p>Callback</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={videolink} alt="videolink" width={35} height={35} />
//           </div>
//           <p>Video Link</p>
//         </div>
//         <div className="image-container">
//           <div className="image-item">
//             <img src={placecall} alt="placecall" width={35} height={35} />
//           </div>
//           <p>Place Call</p>
//         </div>
//         <div className="image-container release">
//           <div className="image-item">
//             <img src={release} alt="release" width={35} height={35} />
//           </div>
//           <p>Release</p>
//         </div>
//       </div>
//       </div>

//       {/* New Section for img2 */}
//       <div className="call-status">
//         <div className="call-status-header">
//           <span className="caller-name">John Smith (505-812456)</span>
//           <div className="status-indicator">● Connected 02:18</div>
//         </div>

//         <div className="status-table">
//           <div className="table-header">
//             <div>Status</div>
//             <div>Name</div>
//             <div >Number</div>
//             <div>DNIS</div>
//           </div>

//           <div className="table-row active">
//             <div>🎧 9.1.1 Active</div>
//             <div>9.1.1</div>
//             <div></div>
//             <div></div>
//           </div>

//           <div className="table-row selected">
//             <div>📞 Connected</div>
//             <div>Yourself</div>
//             <div>7775553001</div>
//             <div></div>
//           </div>

//           <div className="table-row">
//             <div>📞 9.1.1 Connected</div>
//             <div>John Smith</div>
//             <div>2415551655</div>
//             <div>7775553000</div>
//           </div>

//           <div className="table-row">
//             <div>📞 9.1.1 On hold</div>
//             <div>Safety</div>
//             <div></div>
//             <div></div>
//           </div>

//           <div className="table-row">
//             <div>📞 On hold</div>
//             <div>Position</div>
//             <div>7775553001</div>
//             <div></div>
//           </div>

//           <div className="table-row">
//             <div>📞 9.1.1 On hold</div>
//             <div>Marriott</div>
//             <div>2415-45874</div>
//             <div>7775564000</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RightSidebar;
import React from 'react'
import RightSidebarcomponent1 from './RightSidebarcomponent1'
import RightSidebarcomponent2 from './RightSidebarcomponent2'
const RightSidebar = () => {
  return (
    <div>
      {/* <RightSidebarcomponent1 /> */}
      <RightSidebarcomponent2/>
    </div>
  )
}

export default RightSidebar