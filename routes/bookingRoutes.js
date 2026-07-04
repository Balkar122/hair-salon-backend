const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  updateBookingStatus,
} = require("../Controllers/bookingControllers");

// @route   POST /api/bookings
// @desc    Create a new booking (customer submits appointment)
router.post("/", createBooking);

// @route   GET /api/bookings/all
// @desc    Get all bookings (admin views all appointments)
router.get("/all", getAllBookings);

// @route   PATCH /api/bookings/:id/status
// @desc    Update a booking's status (admin confirms/cancels appointment)
router.patch("/:id/status", updateBookingStatus);

module.exports = router;