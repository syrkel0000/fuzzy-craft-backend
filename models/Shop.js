const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  shopeeLink: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["supplies", "tools", "materials", "other"],
    default: "supplies",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Shop", shopSchema);
