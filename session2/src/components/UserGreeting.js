import React from "react";

function UserGreeting({ username }) {
  return (
    <div className="card">
      <h2>Hello, {username}!</h2>
    </div>
  );
}

export default UserGreeting;