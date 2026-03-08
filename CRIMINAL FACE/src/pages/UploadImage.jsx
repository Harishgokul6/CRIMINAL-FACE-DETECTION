// src/pages/UploadImage.jsx
import React, { useState } from "react";
import "./UploadImage.css";

function UploadImage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    alert("Result: " + JSON.stringify(data));
  };

  return (
    <div className="upload-container">
      <h2>Upload Image</h2>
      <p>Upload an image here for face detection.</p>
      <input type="file" onChange={handleFileChange} />
      {preview && <img src={preview} alt="preview" className="preview" />}
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default UploadImage;
