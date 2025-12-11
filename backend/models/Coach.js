const mongoose = require("mongoose");

const CoachSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hourlyRate: { type: Number, required: true },
  availability: [
    {
      dayOfWeek: { type: Number }, 
      start: { type: String },
      end: { type: String }
    }
  ],
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("Coach", CoachSchema);
