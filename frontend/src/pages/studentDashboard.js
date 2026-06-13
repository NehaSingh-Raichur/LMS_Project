import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./studentDashboard.css";

function StudentDashboard() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>LMS</h2>

        <ul>

          <li>
            <Link to="/student">
              🏠 Dashboard
            </Link>
          </li>

          <li>
            <Link to="/courses">
              📚 Courses
            </Link>
          </li>

          <li>
            <Link to="/assignments">
              📝 Assignments
            </Link>
          </li>

          <li>
            <Link to="/quiz">
              ❓ Quiz
            </Link>
          </li>

          <li>
            <Link to="/notes">
              📄 Notes
            </Link>
          </li>

          <li onClick={logout}>
            🚪 Logout
          </li>

        </ul>
      </div>

      <div className="main">

        <h1>Welcome Student 👋</h1>

        <div className="cards">

          <Link to="/courses" className="card-link">
            <div className="card">
              <h3>Total Courses</h3>
              <p>12</p>
            </div>
          </Link>

          <Link to="/assignments" className="card-link">
            <div className="card">
              <h3>Assignments</h3>
              <p>5</p>
            </div>
          </Link>

          <Link to="/quiz" className="card-link">
            <div className="card">
              <h3>Quiz Score</h3>
              <p>85%</p>
            </div>
          </Link>

        </div>

        <div className="course-section">

          <h2>My Courses</h2>

          <Link to="/courses" className="card-link">
            <div className="course-card">
              React Development
            </div>
          </Link>

          <Link to="/courses" className="card-link">
            <div className="course-card">
              MongoDB Masterclass
            </div>
          </Link>

          <Link to="/courses" className="card-link">
            <div className="course-card">
              Node.js Backend
            </div>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;