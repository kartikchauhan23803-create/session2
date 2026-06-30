import React from "react";
import profilePic from "../kc.png";

function MiniProfile() {
  return (
    <div className="profile-card">
      <img
        src={profilePic}
        alt="Profile"
        className="profile-image"
      />

      <h2>Kartik Chauhan</h2>

      <p className="status">
        💻 Front-End Developer | React Learner | Passionate about Web
        Development 🚀
      </p>
    </div>
  );
}

export default MiniProfile; 