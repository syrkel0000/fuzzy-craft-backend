require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

connectDB();

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tutorials", require("./routes/tutorialRoutes"));
app.use("/api/photos", require("./routes/photoRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes"));
app.use("/api/shop", require("./routes/shopRoutes"));

app.get("/", (req, res) => {
  res.json({ message: "Fuzzy Craft API running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
