import React,
{
 useEffect,
 useState
}
from "react";

import axios from "axios";

function Students() {

 const [students,
 setStudents] = useState([]);

 useEffect(() => {

  axios
   .get(
    "http://localhost:5000/api/users/students"
   )
   .then((res) => {
    setStudents(res.data);
   });

 }, []);

 return (

  <div>

   <h1>Students</h1>

   {
    students.map((student) => (

     <div
      key={student._id}
     >

      <h3>
       {student.name}
      </h3>

      <p>
       {student.email}
      </p>

     </div>

    ))
   }

  </div>

 );
}

export default Students;