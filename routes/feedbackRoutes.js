const express = require("express");
const { auth } = require("../middleware/auth");
const {
  createFeedback,
  getFeedbackByPhoto,
  getFeedbackByTutorial,
  deleteFeedback,
} = require("../controllers/feedbackController");

const router = express.Router();

router.post("/", auth, createFeedback);
router.get("/photo/:photoId", getFeedbackByPhoto);
router.get("/tutorial/:tutorialId", getFeedbackByTutorial);
router.delete("/:id", auth, deleteFeedback);

module.exports = router;
