const express = require("express");
const multer = require("multer");
const fs = require("fs");
const Course = require("../models/Course");

const router = express.Router();

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { courseId, type } = req.body;

    const filePath = `/uploads/${req.file.filename}`;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    if (type === "video") {
      course.videos.push({
        title: req.file.originalname,
        url: filePath
      });
    }

    if (type === "pdf") {
      course.pdfs.push({
        title: req.file.originalname,
        url: filePath
      });
    }

    await course.save();

    res.status(200).json({
      message: "Upload Successful",
      filePath
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

module.exports = router;