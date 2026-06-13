const express = require("express");
const router = express.Router();

const {
  createassignment,
  getassignments
} = require("../controllers/assignmentController");

router.post("/", createassignment);
router.get("/", getassignments);

module.exports = router;