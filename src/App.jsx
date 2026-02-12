
import './App.css'

import React, { useRef } from "react";
import "./App.css";

export default function CameraApp() {

  // reference to the video element
  const videoRef = useRef(null);

  // open camera
  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      // attach stream to video
      videoRef.current.srcObject = stream;

    } catch {
      alert("Camera permission denied!");
    }
  };

  // close camera
  const closeCamera = () => {
    const stream = videoRef.current.srcObject;

    // stop all tracks if camera is running
    stream?.getTracks().forEach(track => track.stop());

    videoRef.current.srcObject = null;
  };

  return (
    <div className="container">

      <h2>Simple Camera App</h2>

      <button onClick={openCamera}>Open Camera</button> <br />
      <button onClick={closeCamera}>Close Camera</button>

      <br /><br />

      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="video"
      />

    </div>
  );
}
