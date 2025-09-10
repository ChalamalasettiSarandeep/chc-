import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "../styles/mapview.css";
import marker from '../asserts/marker.svg';

mapboxgl.accessToken = "pk.eyJ1Ijoic3Jpa2FudGhiIiwiYSI6ImNrcnlsN2d2MjExYWwydm44ZWl2eWIzaW4ifQ.AqIktKkMjuUOdT8pfkviOQ";

const MapView = () => {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [-122.320584, 47.598965],
      zoom: 15,
    });

    
    const markerDiv = document.createElement("div");
    markerDiv.className = "custom-marker";
    const img = document.createElement("img");
    img.src = marker;
    img.alt = "Marker";
    markerDiv.appendChild(img);

    new mapboxgl.Marker(markerDiv).setLngLat([-122.320584, 47.598965]).addTo(map);
  

    return () => map.remove();
  }, []);

  return (
    <>
     <div className="map-title">Location</div>
  
  <div ref={mapContainerRef} className="map-view"></div>
  </>)
};

export default MapView;

