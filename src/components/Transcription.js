import React from "react";
import "../styles/Transcription.css";
import { FaPhoneAlt,FaHeadset } from "react-icons/fa";
import { HiOutlineSpeakerWave } from "react-icons/hi2";

const Transcription = () => {
  return (
    <div className="transcription-container">
      <div className="title-container">
      <h2 className="transcription-title">Transcription</h2>
      <HiOutlineSpeakerWave className="soundicon" />
      </div>
      <div className="transcription-content">
      <div className="message agent">
        <FaHeadset className="icon" />
        <div className="top">
          <span className="name">Agent</span>
          <span className="time">09:12:26</span>
        </div>
        <p>911, what's your emergency?</p>
      </div>

      <div className="message caller">
        <FaPhoneAlt className="icon" />
        <div className="top">
          <span className="name">Caller</span>
          <span className="time">09:13:10</span>
        </div>
        <p>There's a fire at my apartment building! I can see flames coming out from the second floor, and the smoke is getting thicker.</p>
      </div>

      <div className="message agent">
        <FaHeadset className="icon" />
        <div className="top">
          <span className="name">Agent</span>
          <span className="time">09:12:26</span>
        </div>
        <p>What’s the address?</p>
      </div>

      <div className="message caller">
        <FaPhoneAlt className="icon" />
        <div className="top">
          <span className="name">Caller</span>
          <span className="time">09:13:10</span>
        </div>
        <p>245 Elm Street, Springfield. The fire is spreading fast! It started in one of the lower apartments.</p>
      </div>

      <div className="message agent">
        <FaHeadset className="icon" />
        <div className="top">
          <span className="name">Agent</span>
          <span className="time">09:12:26</span>
        </div>
        <p>Is anyone inside the building?</p>
      </div>

      <div className="message caller">
        <FaPhoneAlt className="icon" />
        <div className="top">
          <span className="name">Caller</span>
          <span className="time">09:13:10</span>
        </div>
        <p>Yes, I think some people are still upstairs! I heard someone screaming for help a minute ago, but I can’t see anything.</p>
      </div>
    </div>
    </div>
  );
};

export default Transcription;
