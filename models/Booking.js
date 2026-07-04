const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, default: "pending" }, // pending, confirmed, cancelled
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);