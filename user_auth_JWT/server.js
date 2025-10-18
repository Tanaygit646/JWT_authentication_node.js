const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("../user_auth_JWT/config/db");
const userRoutes = require("../user_auth_JWT/routes/user");

dotenv.config();


connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, "view")));


app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "view", "login.html"))
);
app.get("/signup", (req, res) =>
  res.sendFile(path.join(__dirname, "view", "signup.html"))
);


app.use("/api/auth", userRoutes);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
