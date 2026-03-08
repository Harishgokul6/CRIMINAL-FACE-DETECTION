// src/pages/LiveCamera.jsx
import React, { useRef, useState } from "react";
import "./LiveCamera.css";

function LiveCamera() {
  const videoRef = useRef(null);
  const [streaming, setStreaming] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play(); // force playback
      }
      setStreaming(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Camera access denied or not available.");
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStreaming(false);
  };

  return (
    <div className="live-camera">
      <h2>Live Camera</h2>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="camera-feed"
      />
      <div className="controls">
        {!streaming ? (
          <button onClick={startCamera}>🎥 Start Camera</button>
        ) : (
          <button onClick={stopCamera}>🛑 Stop Camera</button>
        )}
      </div>
    </div>
  );
}

export default LiveCamera;
