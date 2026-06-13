import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

function Courses() {

  const [courses, setCourses] =
    useState([]);

  useEffect(() => {

    axios
      .get(
        "http://localhost:5000/api/courses"
      )
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  }, []);

  return (

    <div
      style={{
        padding: "30px"
      }}
    >

      <h1>Available Courses</h1>

      {
        courses.length === 0 ? (

          <p>No Courses Available</p>

        ) : (

          courses.map((course) => (

            <div
              key={course._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "30px",
                boxShadow:
                  "0 2px 10px rgba(0,0,0,0.1)"
              }}
            >

              <h2>
                {course.title}
              </h2>

              <p>
                {course.description}
              </p>

              {/* Videos */}

              {
                course.videos &&
                course.videos.length > 0 && (

                  <div>

                    <h3>
                      Video Lectures
                    </h3>

                    {
                      course.videos.map(
                        (video, index) => (

                          <div
                            key={index}
                            style={{
                              marginBottom:
                                "20px"
                            }}
                          >

                            <p>
                              {video.title}
                            </p>

                            <video
                              width="700"
                              controls
                            >
                              <source
                                src={
                                  `http://localhost:5000${video.url}`
                                }
                                type="video/mp4"
                              />
                            </video>

                          </div>

                        )
                      )
                    }

                  </div>

                )
              }

              {/* PDFs */}

              {
                course.pdfs &&
                course.pdfs.length > 0 && (

                  <div>

                    <h3>
                      PDF Notes
                    </h3>

                    {
                      course.pdfs.map(
                        (pdf, index) => (

                          <div
                            key={index}
                            style={{
                              marginBottom:
                                "20px"
                            }}
                          >

                            <p>
                              {pdf.title}
                            </p>

                            <iframe
                              src={
                                `http://localhost:5000${pdf.url}`
                              }
                              width="100%"
                              height="600"
                              title={
                                pdf.title
                              }
                            />

                          </div>

                        )
                      )
                    }

                  </div>

                )
              }

            </div>

          ))

        )
      }

    </div>

  );
}

export default Courses;