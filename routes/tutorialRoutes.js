const express = require("express");
const { auth, adminOnly } = require("../middleware/auth");
const {
  createTutorial,
  getAllTutorials,
  getTutorialById,
  updateTutorial,
  deleteTutorial,
} = require("../controllers/tutorialController");

const router = express.Router();

router.post("/", auth, adminOnly, createTutorial);
router.get("/", getAllTutorials);
router.get("/:id", getTutorialById);
router.put("/:id", auth, adminOnly, updateTutorial);
router.delete("/:id", auth, adminOnly, deleteTutorial);

module.exports = router;
