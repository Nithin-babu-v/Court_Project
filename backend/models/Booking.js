const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  courtId: { type: mongoose.Schema.Types.ObjectId, ref: "Court", required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  
  equipment: [
    {
      equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Equipment" },
      qty: Number
    }
  ],

  coachId: { type: mongoose.Schema.Types.ObjectId, ref: "Coach" },

  pricingBreakdown: { type: mongoose.Schema.Types.Mixed },

  status: {
    type: String,
    enum: ["confirmed", "cancelled", "waitlist"],
    default: "confirmed"
  }
});

module.exports = mongoose.model("Booking", BookingSchema);
