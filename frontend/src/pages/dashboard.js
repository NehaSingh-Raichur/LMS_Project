import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="stats">

          <div className="card">
            <h3>Courses</h3>
            <p>12</p>
          </div>

          <div className="card">
            <h3>Assignments</h3>
            <p>5</p>
          </div>

          <div className="card">
            <h3>Quiz</h3>
            <p>8</p>
          </div>

        </div>

        <div className="chart-section">

          <div className="chart-card">
            Course Category Chart
          </div>

          <div className="chart-card">
            Hours Spent Chart
          </div>

        </div>

        <div className="running-courses">
          <h2>Running Courses</h2>

          <div className="course-item">
            Python for Beginners
          </div>

          <div className="course-item">
            React Development
          </div>

          <div className="course-item">
            MongoDB Masterclass
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;