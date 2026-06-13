const Quiz = require("../models/Quiz");

// Create Quiz
exports.createQuiz = async (req, res) => {
  try {

    const quiz =
      await Quiz.create(req.body);

    res.status(201).json(quiz);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

// Get Quizzes
exports.getQuizzes = async (req, res) => {
  try {

    const quizzes =
      await Quiz.find()
      .populate("course");

    res.json(quizzes);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};