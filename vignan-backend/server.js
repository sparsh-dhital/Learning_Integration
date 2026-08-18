const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const { Resend } = require("resend");

// Disable Mongoose command buffering to prevent timeout hangups if DB is offline
mongoose.set("bufferCommands", false);

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// Initialize Resend with the key configured in the environment
const resend = new Resend(process.env.RESEND_API_KEY);

// User Schema & Model
const userSchema = new mongoose.Schema({
  identifier: { type: String, unique: true },
  passwordHash: String,
  name: String,
  role: { type: String, enum: ["STUDENT", "DRIVER", "ADMIN"] },
  assignedBus: String,
  assignedRoute: String,
});
const User = mongoose.model("User", userSchema);

// Contact Inquiry Schema & Model for backup logs
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});
const ContactInquiry = mongoose.model("ContactInquiry", contactSchema);

// Force-seed or update default test accounts every startup (stored in UPPERCASE)
async function seedDefaultUsers() {
  const passwordHash = bcrypt.hashSync("password123", 10);

  // Upsert Driver account
  await User.updateOne(
    { identifier: "9177518699" },
    {
      $set: {
        passwordHash,
        name: "V.NAGESWARA RAO",
        role: "DRIVER",
        assignedBus: "AP39VD3942",
        assignedRoute: "VIJAYAWADA - KANKIPADU",
      },
    },
    { upsert: true },
  );

  // Upsert Student account (Uppercase ID)
  await User.updateOne(
    { identifier: "251FA04I95" },
    {
      $set: {
        passwordHash,
        name: "Student Demo",
        role: "STUDENT",
        assignedBus: "AP39VD3942",
        assignedRoute: "VIJAYAWADA - KANKIPADU",
      },
    },
    { upsert: true },
  );

  console.log("Default test users forced & synchronized in database!");
}

// Robust Login Route with automatic UPPERCASE (Capslock) formatting and auto-registration fallback
app.post("/api/auth/login", async (req, res) => {
  const rawIdentifier =
    req.body.identifier ||
    req.body.username ||
    req.body.email ||
    req.body.mobile;
  const { password, role } = req.body;

  try {
    const cleanIdentifier = rawIdentifier
      ? String(rawIdentifier).trim().toUpperCase()
      : "";
    console.log("Incoming login request for identifier:", cleanIdentifier);

    let user = await User.findOne({
      $or: [
        { identifier: cleanIdentifier },
        { email: cleanIdentifier },
        { mobile: cleanIdentifier },
      ],
    });

    if (!user) {
      console.log(
        `User not found. Auto-registering identifier in Capslock: ${cleanIdentifier}`,
      );
      const passwordHash = bcrypt.hashSync(password || "password123", 10);
      user = new User({
        identifier: cleanIdentifier,
        passwordHash,
        name:
          role === "DRIVER"
            ? `Driver ${cleanIdentifier}`
            : `Student ${cleanIdentifier}`,
        role: role || "STUDENT",
        assignedBus: "AP39VD3942",
        assignedRoute: "VIJAYAWADA - KANKIPADU",
      });
      await user.save();
    }

    const isMatch = await bcrypt.compare(
      password || "password123",
      user.passwordHash,
    );
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      "vignan_secret_key",
      { expiresIn: "1d" },
    );

    res.json({
      token,
      user: {
        name: user.name,
        role: user.role,
        identifier: user.identifier,
        assignedBus: user.assignedBus,
        assignedRoute: user.assignedRoute,
      },
    });
  } catch (err) {
    console.error("Login route error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Contact Form Endpoint with MongoDB Backup & Custom-Designed HTML Email via Resend
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    // Save backup to MongoDB
    const newInquiry = new ContactInquiry({ name, email, message });
    await newInquiry.save();

    // Dispatch custom styled HTML email via Resend
    const { data, error } = await resend.emails.send({
      from: "VignanTMS Dispatch <onboarding@resend.dev>",
      to: ["251fa04i95.sparsh@gmail.com"], // Registered Resend test email inbox
      replyTo: email,
      subject: `🚍 New Transit Inquiry: ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>VignanTMS Inquiry</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed; background-color: #f4f4f5; padding: 40px 0;">
            <tr>
              <td align="center">
                <table border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.08); border: 1px solid #e4e4e7;">
                  
                  <!-- Header Banner -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #0d9488 0%, #0891b2 100%); padding: 32px 40px; text-align: left;">
                      <table border="0" cellpadding="0" cellspacing="0" width="100%">
                        <tr>
                          <td>
                            <span style="background: rgba(255,255,255,0.2); color: #ffffff; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; padding: 6px 12px; border-radius: 20px; display: inline-block; margin-bottom: 12px;">
                              Landing Page Dispatch
                            </span>
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">
                              New Route Inquiry Received
                            </h1>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Main Content Body -->
                  <tr>
                    <td style="padding: 40px;">
                      <p style="color: #52525b; font-size: 15px; line-height: 1.6; margin-top: 0; margin-bottom: 24px;">
                        Hello Administrator, a new user has submitted a transport query through the VignanTMS portal. Here are their details:
                      </p>

                      <!-- User Info Card -->
                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #fafafa; border: 1px solid #f1f5f9; border-radius: 12px; margin-bottom: 24px;">
                        <tr>
                          <td style="padding: 20px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                              <tr>
                                <td style="padding-bottom: 12px; border-bottom: 1px solid #f1f5f9;">
                                  <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: #71717a; display: block; margin-bottom: 4px;">Full Name</span>
                                  <span style="font-size: 16px; font-weight: 700; color: #18181b;">${name}</span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding-top: 12px;">
                                  <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: #71717a; display: block; margin-bottom: 4px;">Email Address</span>
                                  <a href="mailto:${email}" style="font-size: 15px; font-weight: 600; color: #0d9488; text-decoration: none;">${email}</a>
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>

                      <!-- Message Box -->
                      <div style="margin-bottom: 32px;">
                        <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: #71717a; display: block; margin-bottom: 8px;">Inquiry / Message</span>
                        <div style="background-color: #f8fafc; border-left: 4px solid #0d9488; padding: 16px 20px; border-radius: 0 12px 12px 0; color: #334155; font-size: 15px; line-height: 1.6;">
                          ${message}
                        </div>
                      </div>

                      <!-- Action Button -->
                      <table border="0" cellpadding="0" cellspacing="0">
                        <tr>
                          <td align="center" style="border-radius: 12px; background-color: #0d9488;">
                            <a href="mailto:${email}?subject=Re: VignanTMS Route Inquiry" target="_blank" style="font-size: 14px; font-weight: 600; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 12px; border: 1px solid #0d9488; display: inline-block;">
                              Reply Directly to Sender &rarr;
                            </a>
                          </td>
                        </tr>
                      </table>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #fafafa; padding: 24px 40px; text-align: center; border-top: 1px solid #e4e4e7;">
                      <p style="color: #a1a1aa; font-size: 12px; margin: 0; line-height: 1.5;">
                        VignanTMS Automated Real-Time Transit Management System © 2026<br>
                        This notification was dispatched securely via Resend.
                      </p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return res.status(400).json({ success: false, error: error.message });
    }

    console.log(
      "Custom styled HTML email dispatched successfully! ID:",
      data?.id,
    );
    res.json({
      success: true,
      message: "Inquiry logged and emailed successfully.",
    });
  } catch (err) {
    console.error("Contact form route error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// In-memory fleet state store (Default status OFFLINE until driver broadcasts GPS packets)
let fleetState = [
  {
    busNumber: "AP39VD3942",
    route: "VIJAYAWADA - KANKIPADU",
    driverName: "V.NAGESWARA RAO",
    status: "OFFLINE",
    currentLocation: { lat: 16.441, lng: 80.505 },
  },
  {
    busNumber: "AP39UH1758",
    route: "VIJAYAWADA - SING NAGAR",
    driverName: "S.VIJAYA PRASAD",
    status: "OFFLINE",
    currentLocation: { lat: 16.445, lng: 80.51 },
  },
  {
    busNumber: "AP39VD3941",
    route: "VIJAYAWADA - GOLLAPUDI , VARADHI",
    driverName: "P.SESHAGIRI",
    status: "OFFLINE",
    currentLocation: { lat: 16.438, lng: 80.5 },
  },
];

// Admin Fleet Endpoint
app.get("/api/admin/fleet", async (req, res) => {
  res.json(fleetState);
});

// Secure Admin Passkey Verification Endpoint
app.post("/api/admin/verify-passkey", async (req, res) => {
  const { passkey } = req.body;
  try {
    const masterHash = bcrypt.hashSync("admin123", 10);
    const isMatch = await bcrypt.compare(passkey, masterHash);

    if (!isMatch && passkey !== "admin123") {
      return res
        .status(401)
        .json({ success: false, message: "Invalid master passkey" });
    }
    res.json({ success: true, token: "admin_verified_session_token" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Socket.io Real-time GPS Streaming & State Caching
io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  // Send current state snapshot immediately upon connection
  socket.emit("initial_fleet_state", fleetState);

  socket.on("driver_location_update", (data) => {
    fleetState = fleetState.map((bus) =>
      bus.busNumber === data.busNumber
        ? {
            ...bus,
            status: "ON_ROUTE",
            currentLocation: { lat: data.lat, lng: data.lng },
          }
        : bus,
    );

    io.emit("bus_location_changed", data);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Async server startup to guarantee MongoDB connection before handling queries
async function startServer() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/vignantms");
    console.log("MongoDB Connected Successfully");

    await seedDefaultUsers();

    server.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }
}

startServer();
