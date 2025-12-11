const Booking = require("../models/Booking");
const calculatePrice = require("../services/priceService");

exports.createBooking = async (req, res) => {
  try {
    const { userId, courtId, startTime, endTime, equipment, coachId } = req.body;

    // Calculate total price
    const pricing = await calculatePrice(courtId, startTime, endTime, equipment, coachId);

    const booking = await Booking.create({
      userId,
      courtId,
      startTime,
      endTime,
      equipment,
      coachId,
      pricingBreakdown: pricing
    });

    res.json({ message: "Booking successful", booking });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Booking failed" });
  }
};
