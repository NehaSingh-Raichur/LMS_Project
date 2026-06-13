import React, { useState } from "react";
import axios from "axios";

function Upload() {

  const [file, setFile] = useState(null);

 const uploadFile = async () => {
  try {

    const formData = new FormData();

    formData.append("file", file);

    const res = await axios.post(
      "http://localhost:5000/api/upload",
      formData
    );

    console.log(res.data);

    alert("Upload Successful");

  } catch (err) {

    console.error(err);

    alert(
      err.response?.data?.message ||
      err.message
    );
  }
};
  return (
    <div>

      <h2>Upload Files</h2>

      <input
        type="file"
        onChange={(e)=>
          setFile(
            e.target.files[0]
          )
        }
      />

      <button
        onClick={uploadFile}
      >
        Upload
      </button>

    </div>
  );
}

export default Upload;