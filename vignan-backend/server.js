require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Bus = require("./models/Bus");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

app.use(cors());
app.use(express.json());

// ==========================================
// DATABASE CONNECTION
// ==========================================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================
app.post("/api/auth/login", async (req, res) => {
  try {
    const { identifier, password, role } = req.body;

    // 1. Find the user by their ID and Role
    const user = await User.findOne({
      identifier: identifier.toUpperCase(),
      role: role,
    });

    if (!user) {
      return res
        .status(404)
        .json({ error: "Account not found. Please check your details." });
    }

    // 2. Verify the password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ error: "Invalid password or security PIN." });
    }

    // 3. Generate Secure JWT Token
    const token = jwt.sign(
      { id: user._id, role: user.role, identifier: user.identifier },
      process.env.JWT_SECRET,
      { expiresIn: "12h" },
    );

    // 4. Send back token and safe user profile (without password)
    const userData = {
      id: user._id,
      identifier: user.identifier,
      role: user.role,
      name: user.name,
      assignedBus: user.assignedBus,
      assignedRoute: user.assignedRoute,
    };

    res.json({ token, userData });
  } catch (error) {
    console.error("Login Error:", error);
    res
      .status(500)
      .json({ error: "Internal server error during authentication." });
  }
});

// ==========================================
// SOCKET.IO REAL-TIME ENGINE
// ==========================================
io.on("connection", (socket) => {
  console.log("📡 New client connected to live tracking:", socket.id);

  socket.on("driver_location_update", async (data) => {
    socket.broadcast.emit("bus_location_changed", data);

    await Bus.findOneAndUpdate(
      { busNumber: data.busNumber },
      { currentLocation: { lat: data.lat, lng: data.lng }, status: "ON_ROUTE" },
    );
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

// Force the server to strictly listen on IPv4 to match the frontend
server.listen(PORT, "127.0.0.1", () => {
  console.log(
    `🚀 VignanTMS Engine strictly bound to IPv4 on http://127.0.0.1:${PORT}`,
  );
});