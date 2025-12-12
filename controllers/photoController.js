const PhotoUpload = require("../models/PhotoUpload");

const uploadPhoto = async (req, res) => {
  try {
    console.log("Upload request:", req.body);
    const { tutorial, caption, photoUrl } = req.body;

    const photo = new PhotoUpload({
      tutorial,
      uploadedBy: req.userId,
      photoUrl,
      caption,
      status: "pending",
    });

    await photo.save();
    await photo.populate("uploadedBy", "username");
    await photo.populate("tutorial", "title");

    res.status(201).json({ message: "Photo uploaded", photo });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: error.message });
  }
};

const getPendingPhotos = async (req, res) => {
  try {
    const photos = await PhotoUpload.find({ status: "pending" })
      .populate("uploadedBy", "username")
      .populate("tutorial", "title");

    res.json(photos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getApprovedPhotos = async (req, res) => {
  try {
    const photos = await PhotoUpload.find({ status: "approved" })
      .populate("uploadedBy", "username")
      .populate("tutorial", "title");

    res.json(photos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const approvePhoto = async (req, res) => {
  try {
    const photo = await PhotoUpload.findByIdAndUpdate(
      req.params.id,
      { status: "approved", approvedBy: req.userId, approvedAt: new Date() },
      { new: true }
    ).populate("uploadedBy", "username");

    res.json({ message: "Photo approved", photo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const rejectPhoto = async (req, res) => {
  try {
    const photo = await PhotoUpload.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    res.json({ message: "Photo rejected", photo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePhoto = async (req, res) => {
  try {
    const photo = await PhotoUpload.findByIdAndDelete(req.params.id);

    if (!photo) {
      return res.status(404).json({ message: "Photo not found" });
    }

    res.json({ message: "Photo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPhotoById = async (req, res) => {
  try {
    const photo = await PhotoUpload.findById(req.params.id)
      .populate("uploadedBy", "username")
      .populate("tutorial", "title");

    if (!photo) {
      return res.status(404).json({ message: "Photo not found" });
    }

    res.json(photo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadPhoto,
  getPendingPhotos,
  getApprovedPhotos,
  approvePhoto,
  rejectPhoto,
  deletePhoto,
  getPhotoById,
};
