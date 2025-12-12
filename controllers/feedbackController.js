const Feedback = require("../models/Feedback");

const createFeedback = async (req, res) => {
  try {
    const { photoUpload, tutorial, comment, rating } = req.body;

    const feedback = new Feedback({
      photoUpload,
      tutorial,
      feedbackFrom: req.userId,
      comment,
      rating,
    });

    await feedback.save();
    await feedback.populate("feedbackFrom", "username");

    res.status(201).json({ message: "Feedback submitted", feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFeedbackByPhoto = async (req, res) => {
  try {
    const feedback = await Feedback.find({
      photoUpload: req.params.photoId,
    }).populate("feedbackFrom", "username");

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFeedbackByTutorial = async (req, res) => {
  try {
    const feedback = await Feedback.find({
      tutorial: req.params.tutorialId,
    }).populate("feedbackFrom", "username");

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    if (
      feedback.feedbackFrom.toString() !== req.userId &&
      req.userRole !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: "Feedback deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createFeedback,
  getFeedbackByPhoto,
  getFeedbackByTutorial,
  deleteFeedback,
};
