import { useState } from "react";
import "./name-preview.css";

function NamePreview() {
  const [name, setName] = useState("");

  return (
    <div className="name-preview">
      <h3>Name Preview</h3>

      <label htmlFor="user-name">Username</label>

      <input
        type="text"
        id="user-name"
        placeholder="Enter Your Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <p className="name-preview-message">Hello, {name}</p>

      <button type="button" onClick={() => setName("")}>
        Clear
      </button>
    </div>
  );
}

export default NamePreview;
