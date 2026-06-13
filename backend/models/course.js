const mongoose = require("mongoose");


const CourseSchema = new mongoose.Schema({
  title: String,

  description: String,

   videos: [
    {
      title: String,
      url: String
    }
  ],

  pdfs: [
    {
      title: String,
      url: String
    }
  ],

  notes: [
    {
      title: String,
      content: String
    }
  ],

  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }]
});

module.exports = mongoose.model("Course", CourseSchema);