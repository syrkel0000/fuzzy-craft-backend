const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  photoUpload: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PhotoUpload",
    required: true,
  },
  tutorial: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tutorial",
  },
  feedbackFrom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  comment: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Feedback", feedbackSchema);
