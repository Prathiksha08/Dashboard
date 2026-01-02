const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware"); // 
const taskRoutes = require("./routes/taskRoutes");
const cors = require("cors");


const app = express();
const PORT = 5000;

app.use(express.json());

 app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

 


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


// ✅ PROTECTED ROUTE
app.get("/api/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    userId: req.userId,
  });
});

// Test route
app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
