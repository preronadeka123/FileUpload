import React, { useState } from 'react';

function FileUpload() {
  const [file, setFile] = useState(null);

  // Handle file selection
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  // Handle form submit (frontend only)
  const handleSubmit = (event) => {
    event.preventDefault();
    if (file) {
      // use a template literal and correct property access
      alert(`Selected file: ${file.name}`);
    } else {
      alert("Please select a file first!");
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>📤 Upload File (Frontend Only)</h2>

      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} />
        <br /><br />
        <button type="submit">Upload</button>
      </form>

      {/* Show file info */}
      {file && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>File Name:</strong> {file.name}</p>
          <p><strong>File Type:</strong> {file.type}</p>
          <p><strong>File Size:</strong> {(file.size / 1024).toFixed(2)} KB</p>

          {/* Show preview if image */}
          {file.type.startsWith("image/") && (
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              width="200"
              style={{ marginTop: '10px', borderRadius: '10px' }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default FileUpload;
        
       
