const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  assignment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assignment"
  },

  fileUrl: String,

  marks: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model(
  "Submission",
  SubmissionSchema
);