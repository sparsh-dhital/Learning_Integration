const mongoose = require("mongoose");

const busSchema = new mongoose.Schema(
  {
    busNumber: { type: String, required: true, unique: true },
    route: { type: String, required: true },
    driverName: { type: String, required: true },
    driverMobile: { type: String, required: true },
    status: {
      type: String,
      enum: ["OFFLINE", "ON_ROUTE", "MAINTENANCE"],
      default: "OFFLINE",
    },
    currentLocation: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Bus", busSchema);