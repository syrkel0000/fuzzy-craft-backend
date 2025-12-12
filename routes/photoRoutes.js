const express = require("express");
const { auth, adminOnly } = require("../middleware/auth");
const {
  uploadPhoto,
  getPendingPhotos,
  getApprovedPhotos,
  approvePhoto,
  rejectPhoto,
  deletePhoto,
  getPhotoById,
} = require("../controllers/photoController");

const router = express.Router();

router.post("/", auth, uploadPhoto);
router.get("/pending", auth, adminOnly, getPendingPhotos);
router.get("/approved", getApprovedPhotos);
router.get("/:id", auth, getPhotoById);
router.put("/:id/approve", auth, adminOnly, approvePhoto);
router.put("/:id/reject", auth, adminOnly, rejectPhoto);
router.delete("/:id", auth, adminOnly, deletePhoto);

module.exports = router;
