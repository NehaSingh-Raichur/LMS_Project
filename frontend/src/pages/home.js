import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">

      <h1>Learning Management System</h1>

      <p>
        Learn, Teach and Grow Together
      </p>

      <div className="buttons">

        <Link to="/login">
          <button className="home-btn">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="home-btn">
            Register
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Home;