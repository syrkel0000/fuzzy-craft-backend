const Tutorial = require("../models/Tutorial");

const createTutorial = async (req, res) => {
  try {
    const {
      title,
      description,
      youtubeUrl,
      materials,
      difficulty,
      estimatedTime,
      thumbnail,
    } = req.body;

    const tutorial = new Tutorial({
      title,
      description,
      youtubeUrl,
      materials,
      difficulty,
      estimatedTime,
      thumbnail,
      createdBy: req.userId,
    });

    await tutorial.save();
    res.status(201).json({ message: "Tutorial created", tutorial });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllTutorials = async (req, res) => {
  try {
    const tutorials = await Tutorial.find().populate("createdBy", "username");
    res.json(tutorials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTutorialById = async (req, res) => {
  try {
    const tutorial = await Tutorial.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate("createdBy", "username");

    if (!tutorial) {
      return res.status(404).json({ message: "Tutorial not found" });
    }

    res.json(tutorial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTutorial = async (req, res) => {
  try {
    const tutorial = await Tutorial.findById(req.params.id);

    if (!tutorial) {
      return res.status(404).json({ message: "Tutorial not found" });
    }

    if (
      tutorial.createdBy.toString() !== req.userId &&
      req.userRole !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    Object.assign(tutorial, req.body);
    await tutorial.save();

    res.json({ message: "Tutorial updated", tutorial });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTutorial = async (req, res) => {
  try {
    const tutorial = await Tutorial.findById(req.params.id);

    if (!tutorial) {
      return res.status(404).json({ message: "Tutorial not found" });
    }

    if (
      tutorial.createdBy.toString() !== req.userId &&
      req.userRole !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Tutorial.findByIdAndDelete(req.params.id);
    res.json({ message: "Tutorial deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTutorial,
  getAllTutorials,
  getTutorialById,
  updateTutorial,
  deleteTutorial,
};
