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
        {/* <GridLayout
                  className="grid-layout"
                  layout={initialLayout}
                  cols={5}
                  rowHeight={50}
                  width={window.innerWidth}
                  draggableHandle=".drag-handle"
                  isDraggable={true}
                  isResizable={true}
                > */}
        <div className="left-content">
      <div className="main-content">
        <Sidebar />
        <div className="middle-content">
          <CallerInfo />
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
        {/* </GridLayout>  */}
        </div>  
        </div>
  );
};

export default App;
