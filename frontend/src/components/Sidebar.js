import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">LMS</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/assignments">Assignments</Link>
      <Link to="/quiz">Quiz</Link>
    </div>
  );
}

export default Sidebar;