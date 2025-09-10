import React from "react";
import "../styles/sidebar.css";
import answer from '../asserts/answer.svg';
import mute from '../asserts/mute.svg';
import hold from '../asserts/hold.svg';
import privacy from '../asserts/privacy.svg';
import join from '../asserts/join.svg';
import textcall from '../asserts/textcall.svg';
import callback from '../asserts/callback.svg';
import placecall from '../asserts/placecall.svg';
import release from '../asserts/release.svg';
import videolink from '../asserts/videolink.svg'


const Sidebar = () => {
  return(
    <aside className="sidebar">
    <div className="sidebar-header">
    <h5 className="header-title">📞 My Active Calls</h5>
  </div>
 <div className="caller-info">
      <div className="image-row">
        <div className="image-container answer">
          <div className="image-item">
            <img src={answer} width={25} height={25} alt="answer" />
          </div>
          <p>Answer</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={mute} alt="mute" width={25} height={25} />
          </div>
          <p>Mute</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={hold} alt="hold" width={25} height={25} />
          </div>
          <p>Hold</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={privacy} alt="privacy" width={25} height={25} />
          </div>
          <p>Privacy</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={join} alt="join" width={25} height={25} />
          </div>
          <p>Join</p>
        </div>
      </div>

      <div className="image-row">
        <div className="image-container">
          <div className="image-item">
            <img src={textcall} alt="textcall" width={25} height={25} />
          </div>
          <p>Text Call</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={callback} alt="callback" width={25} height={25} />
          </div>
          <p>Callback</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={videolink} alt="videolink" width={25} height={25} />
          </div>
          <p>Video Link</p>
        </div>
        <div className="image-container">
          <div className="image-item">
            <img src={placecall} alt="placecall" width={25} height={25} />
          </div>
          <p>Place Call</p>
        </div>
        <div className="image-container release">
          <div className="image-item">
            <img src={release} alt="release" width={25} height={25} />
          </div>
          <p>Release</p>
        </div>
      </div>
      </div>    
      </aside>
)}
export default Sidebar;