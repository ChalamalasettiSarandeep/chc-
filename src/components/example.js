import React from "react";
import GridLayout from "react-grid-layout";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MapView from "./components/MapView";
import CallerInfo from "./components/CallerInfo";
import RightSidebar from "./components/RightSidebar";
import Transcription from "./components/Transcription";
import CallTable from "./components/CallTable";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "./App.css";

const initialLayout = [
  { i: "sidebar", x: 0, y: 0, w: 1, h: 10 },
  { i: "callerInfo", x: 1, y: 0, w: 2, h: 5 },
  { i: "mapView", x: 1, y: 5, w: 2, h: 5 },
  { i: "transcription", x: 3, y: 0, w: 1, h: 10 },
  { i: "callTable", x: 0, y: 10, w: 4, h: 6 },
  { i: "rightSidebar", x: 4, y: 0, w: 1, h: 16 },
];

const App = () => {
  
  return (
    <div className="app-container">
      <Header />
      <div className="wrapper">
        <GridLayout
          className="grid-layout"
          layout={initialLayout}
          cols={5}
          rowHeight={50}
          width={window.innerWidth}
          draggableHandle=".drag-handle"
          isDraggable={true}
          isResizable={true}
        >
          <div key="sidebar" className="grid-item drag-handle sidebar-drag">
            <Sidebar />
          </div>
          <div key="callerInfo" className="grid-item drag-handle">
            <CallerInfo />
          </div>
          <div key="mapView" className="grid-item drag-handle">
            <MapView />
          </div>
          <div key="transcription" className="grid-item drag-handle">
            <Transcription />
          </div>
          <div key="callTable" className="grid-item drag-handle">
            <CallTable />
          </div>
          <div key="rightSidebar" className="grid-item drag-handle">
            <RightSidebar />
          </div>
        </GridLayout>
      </div>
    </div>
  );
};

export default App;
