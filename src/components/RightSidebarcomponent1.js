import React from 'react';
import '../styles/rightsidebarcomponent1.css'; 
import answer from '../asserts/answer.svg';
import mute from '../asserts/mute.svg';
import hold from '../asserts/hold.svg';
import privacy from '../asserts/privacy.svg';
import join from '../asserts/join.svg';
import textcall from '../asserts/textcall.svg';
import callback from '../asserts/callback.svg';
import placecall from '../asserts/placecall.svg';
import release from '../asserts/release.svg';
import videolink from '../asserts/videolink.svg';

const RightSidebarcomponent1 = () => {
  return (
    <div className="right-sidebar1-container">
      <div className="header-bar">
        <span>📶 My Active Calls</span>
      </div>

      <div className="active-call-card">
        <div className="active-call-header">
          <span className="active-call-label">Active Call</span>
          <span className="caller-info"><span className="caller-number">241-555-1106</span> John Smith</span>
        </div>

        <div className="call-actions-row">
          <div className="call-action">
            <img src={answer} alt="Answer" />
            <span>Answer</span>
          </div>
          <div className="call-action">
            <img src={textcall} alt="Text Call" />
            <span>Text Call</span>
          </div>
          <div className="call-action">
            <img src={callback} alt="Callback" />
            <span>Callback</span>
          </div>
          <div className="call-action">
            <img src={videolink} alt="Video Link" />
            <span>Video Link</span>
          </div>
          <div className="call-action">
            <img src={placecall} alt="Place Call" />
            <span>Place Call</span>
          </div>
        </div>
        <div className="divider"></div>

        <div className="bottom-controls-row">
          <div className="tc-line">
            <span className="line-name">TC - Line 01</span>
            <span className="line-user">Jane Doe</span>
          </div>
          <div className="call-action">
            <img src={privacy} alt="Privacy" />
            <span>Privacy</span>
          </div>
          <div className="call-action">
            <img src={hold} alt="Hold" />
            <span>Hold</span>
          </div>
          <div className="call-action">
            <img src={mute} alt="Mute" />
            <span>Mute</span>
          </div>
          <div className="call-action">
            <img src={join} alt="Join" />
            <span>Join</span>
          </div>
          <div className="call-action">
            <img src={release} alt="Release" className="release-red" />
            <span>Release</span>
          </div>
        </div>
      </div>

      <div className="secondary-call-card">
        <div className="top-row">
          <span className="add-icon">➕</span>
          <img src={answer} alt="Answer" className="answer-call" />
          
          <div className="caller-block">
            <span className="caller-number">241-555-1106</span>
            <span className="caller-name">John Smith</span>
          </div>
          <span className="call-time">05:28</span>
        </div>

        <div className="status-row">
          <div className="status-info">
            <div className="status-label">9-1-1</div>
            <div className="status-value">Active</div>
          </div>
          <div className="call-control-row">
            <img src={hold} alt="Hold" />
            <img src={mute} alt="Mute" />
            <img src={release} alt="Release" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebarcomponent1;
