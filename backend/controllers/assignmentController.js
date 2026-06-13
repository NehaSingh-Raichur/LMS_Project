const assignment = require("../models/assignment");

exports.createassignment = async (req, res) => {
  try {
    const assignment = await assignment.create(req.body);

    res.status(201).json(assignment);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getassignments = async (req, res) => {
  try {
    const assignments = await assignment.find();

    res.json(assignments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};