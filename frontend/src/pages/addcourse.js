import React, { useState } from "react";
import axios from "axios";

function AddCourse() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const saveCourse = async () => {

    await axios.post(
      "http://localhost:5000/api/courses",
      {
        title,
        description
      }
    );

    alert("Course Added");
  };

  return (
    <div>
      <h2>Add Course</h2>

      <input
        placeholder="Course Title"
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <br /><br />

      <textarea
        placeholder="Description"
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <br /><br />

      <button onClick={saveCourse}>
        Save Course
      </button>
    </div>
  );
}

export default AddCourse;