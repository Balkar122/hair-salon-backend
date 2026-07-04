const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: String },
    description: { type: String },
    image: { type: String }, // NEW: stores image URL
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);