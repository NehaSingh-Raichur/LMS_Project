import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import "./App.css";
import AddCourse from "./pages/addcourse";

import Login from "./components/Login";
import Register from "./components/Register";

import Home from "./pages/home";
import Dashboard from "./pages/dashboard";
import Courses from "./pages/courses";
import Assignments from "./pages/assignment";
import Quiz from "./pages/quiz";
import Upload from "./pages/upload";

import StudentDashboard from "./pages/studentDashboard";
import InstructorDashboard from "./pages/instructorDashboard";
import Students from "./pages/students";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboards */}
        <Route
          path="/student"
          element={<StudentDashboard />}
        />

        <Route
          path="/instructor"
          element={<InstructorDashboard />}
        />

        {/* Other LMS Pages */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
  path="/addcourse"
  element={<AddCourse />}
/>

        <Route
          path="/assignments"
          element={<Assignments />}
        />

        <Route
          path="/quiz"
          element={<Quiz />}
        />

        <Route
          path="/upload"
          element={<Upload />}
        />

        <Route
 path="/students"
 element={<Students />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;