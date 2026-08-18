const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    identifier: {
      type: String,
      required: true,
      unique: true, // Registration No for Students, Mobile No for Drivers
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["STUDENT", "DRIVER"],
      required: true,
    },
    name: {
      type: String,
    },
    // Driver specific fields
    assignedBus: {
      type: String,
    },
    assignedRoute: {
      type: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);