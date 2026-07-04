const Booking = require("../models/Booking");
const sendEmail = require("../utils/sendEmail");
const sendWhatsApp = require("../utils/sendWhatsApp");

// @desc  Create a new booking (customer) — checks for time slot conflicts
const createBooking = async (req, res) => {
  try {
    const { date, time } = req.body;

    const existingBooking = await Booking.findOne({
      date,
      time,
      status: { $ne: "cancelled" },
    });

    if (existingBooking) {
      return res.status(409).json({
        message: "This time slot is already booked. Please choose a different time.",
      });
    }

    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to create booking", error: err.message });
  }
};

// @desc  Get all bookings (admin)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
};

// @desc  Update booking status (admin confirms/cancels) — notifies customer via Email
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (status === "confirmed") {
      const msg = `Hi ${booking.name}, your appointment for "${booking.service}" on ${booking.date} at ${booking.time} is CONFIRMED ✅. See you soon! - RV Hair Salon`;
      // WhatsApp disabled for now — sandbox only works for joined numbers.
      // Re-enable once WhatsApp Business Sender is approved:
      // await sendWhatsApp(booking.phone, msg);
      await sendEmail(booking.email, "Your Appointment is Confirmed ✅", msg);
    } else if (status === "cancelled") {
      const msg = `Hi ${booking.name}, your appointment for "${booking.service}" on ${booking.date} at ${booking.time} was CANCELLED. Please contact us to reschedule. - RV Hair Salon`;
      // await sendWhatsApp(booking.phone, msg);
      await sendEmail(booking.email, "Your Appointment was Cancelled", msg);
    }

    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to update status", error: err.message });
  }
};

module.exports = { createBooking, getAllBookings, updateBookingStatus };