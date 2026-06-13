import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./instructorDashboard.css";

function InstructorDashboard() {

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
            <Link to="/instructor">
              🏠 Dashboard
            </Link>
          </li>

          <li>
            <Link to="/courses">
              📚 Add Course
            </Link>
          </li>

          <li>
            <Link to="/upload">
              🎥 Upload Videos
            </Link>
          </li>

          <li>
            <Link to="/upload">
              📄 Upload PDFs
            </Link>
          </li>

          <li>
            <Link to="/upload">
              📝 Upload Notes
            </Link>
          </li>

          <li>
            <Link to="/assignments">
              📋 Assignments
            </Link>
          </li>

          <li>
            <Link to="/quiz">
              ❓ Quiz
            </Link>
          </li>

          <li>
            <Link to="/students">
              👨‍🎓 Students
            </Link>
          </li>

          <li onClick={logout}>
            🚪 Logout
          </li>

        </ul>
      </div>

      <div className="main">

        <h1>Instructor Dashboard 👨‍🏫</h1>

        <div className="cards">

          <Link to="/courses" className="card-link">
            <div className="card">
              <h3>Total Courses</h3>
              <p>8</p>
            </div>
          </Link>

          <Link to="/students" className="card-link">
            <div className="card">
              <h3>Total Students</h3>
              <p>120</p>
            </div>
          </Link>

          <Link to="/assignments" className="card-link">
            <div className="card">
              <h3>Assignments</h3>
              <p>15</p>
            </div>
          </Link>

          <Link to="/quiz" className="card-link">
            <div className="card">
              <h3>Quizzes</h3>
              <p>10</p>
            </div>
          </Link>

        </div>

        <div className="action-section">

          <Link to="/courses" className="card-link">
            <div className="action-card">
              ➕ Add New Course
            </div>
          </Link>

          <Link to="/upload" className="card-link">
            <div className="action-card">
              🎥 Upload Video
            </div>
          </Link>

          <Link to="/upload" className="card-link">
            <div className="action-card">
              📄 Upload PDF
            </div>
          </Link>

          <Link to="/upload" className="card-link">
            <div className="action-card">
              📝 Upload Notes
            </div>
          </Link>

          <Link to="/assignments" className="card-link">
            <div className="action-card">
              📋 Create Assignment
            </div>
          </Link>

          <Link to="/quiz" className="card-link">
            <div className="action-card">
              ❓ Create Quiz
            </div>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default InstructorDashboard;