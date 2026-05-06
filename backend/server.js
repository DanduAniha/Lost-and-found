const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./Routes/authRoutes");



dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("Lost & Found API Running 🚀");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("DB Error:", err));

const PORT = process.env.PORT || 5000;
const protect = require("./middleware/authMiddleware");

app.get("/api/test", protect, (req, res) => {
  res.json({
    message: "Protected route working",
    userId: req.user
  });
});
const itemRoutes = require("./Routes/itemRoutes");
app.use("/api/items", itemRoutes);
app.use("/uploads", express.static("uploads"));



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
