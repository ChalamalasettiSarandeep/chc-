import React from "react";
import { Responsive, WidthProvider } from "react-grid-layout";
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

const ResponsiveGridLayout = WidthProvider(Responsive);

const layouts = {
  lg: [
    { i: "header", x: 0, y: 0, w: 12, h: 0.7, static: true }, 

    { i: "sidebar", x: 0, y: 1, w: 1, h: 6 },
    { i: "callerInfo", x: 1, y: 1, w: 2, h: 6 },
    { i: "mapView", x: 3, y: 1, w: 4, h: 6 },
    { i: "transcription", x: 7, y: 1, w: 2, h: 6 },
    { i: "rightSidebar", x: 10, y: 1, w: 3, h: 9 },

    { i: "callTable", x: 0, y: 4, w: 9, h: 4 }
  ],
  md: [
    { i: "header", x: 0, y: 0, w: 10, h: 1, static: true },
  
    { i: "sidebar", x: 0, y: 1, w: 2, h: 6 },
    { i: "callerInfo", x: 2, y: 1, w: 3, h: 6 },
    { i: "mapView", x: 5, y: 1, w: 5, h: 6 },
  
    // Modify the transcription and rightSidebar positions to be side by side
    { i: "transcription", x: 0, y: 2, w: 5, h: 8 },  // Transcription in the first part of the second row
    { i: "rightSidebar", x: 5, y: 2, w: 5, h: 8 },  // Right sidebar in the second part of the second row
  
    { i: "callTable", x: 0, y: 3, w: 10, h: 4 }
  ]
  ,
  sm: [
    { i: "header", x: 0, y: 0, w: 8, h: 1, static: true },

    { i: "sidebar", x: 0, y: 1, w: 8, h: 3 },
    { i: "callerInfo", x: 0, y: 4, w: 4, h: 3 },
    { i: "mapView", x: 4, y: 4, w: 4, h: 3 },
    { i: "transcription", x: 0, y: 7, w: 8, h: 3 },
    { i: "rightSidebar", x: 0, y: 10, w: 8, h: 4 },

    { i: "callTable", x: 0, y: 14, w: 8, h: 4 }
  ],
  xs: [
    { i: "header", x: 0, y: 0, w: 6, h: 1, static: true },

    { i: "sidebar", x: 0, y: 1, w: 6, h: 3 },
    { i: "callerInfo", x: 0, y: 4, w: 6, h: 3 },
    { i: "mapView", x: 0, y: 7, w: 6, h: 3 },
    { i: "transcription", x: 0, y: 10, w: 6, h: 3 },
    { i: "rightSidebar", x: 0, y: 13, w: 6, h: 3 },

    { i: "callTable", x: 0, y: 16, w: 6, h: 4 }
  ]
};

const App = () => {
  return (
    <div className="app-container">
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480 }}
        cols={{ lg: 12, md: 10, sm: 8, xs: 6 }}
        rowHeight={100}
        draggableHandle=".drag-handle"
        isDraggable={true}
        isResizable={true}
      >
        <div key="header" className="grid-item header"><Header /></div>
        <div key="sidebar" className="grid-item drag-handle"><Sidebar /></div>
        <div key="callerInfo" className="grid-item drag-handle"><CallerInfo /></div>
        <div key="mapView" className="grid-item drag-handle"><MapView /></div>
        <div key="transcription" className="grid-item drag-handle"><Transcription /></div>
        <div key="rightSidebar" className="grid-item drag-handle"><RightSidebar /></div>
        <div key="callTable" className="grid-item drag-handle"><CallTable /></div>
      </ResponsiveGridLayout>
    </div>
  );
};

export default App;
