import React from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MapView from "./components/MapView";
import CallerInfo from "./components/CallerInfo";
import RightSidebar from "./components/RightSidebar";
import Transcription from "./components/Transcription";
import CallTable from "./components/CallTable";
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <Header />
      <div className="wrapper">
        <div className="left-content">
      <div className="main-content">
        <Sidebar />
        <div className="Caller-Information">
        <CallerInfo />
        </div>
        <div className="middle-content">
          <MapView />
        </div>
        <div className="middle-right">
          <Transcription />
        </div>
        </div>
        <div className="bottom-content">
        <CallTable />
        </div>
      </div>    
      <div className="right-content">
          <RightSidebar />
        </div>  
        </div>  
        </div>
  );
};

export default App;