const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("../user_auth_JWT/config/db");
const userRoutes = require("../user_auth_JWT/routes/user");

dotenv.config();

// ✅ Connect to MongoDB
connectDB();

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve static files (like login.html, signup.html)
app.use(express.static(path.join(__dirname, "view")));

// ✅ Routes for frontend
app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "view", "login.html"))
);
app.get("/signup", (req, res) =>
  res.sendFile(path.join(__dirname, "view", "signup.html"))
);

// ✅ Backend API routes
app.use("/api/auth", userRoutes);

// ✅ Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
