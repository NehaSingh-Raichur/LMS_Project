const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.get("/students", async (req, res) => {
  try {

    const students = await User.find({
      role: "student"
    });

    res.json(students);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
});

module.exports = router;