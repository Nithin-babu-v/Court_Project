require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());


app.use("/api/courts", require("./routes/courtRoutes"));
app.use("/api/equipment", require("./routes/equipmentRoutes"));
app.use("/api/coaches", require("./routes/coachRoutes"));
app.use("/api/pricing-rules", require("./routes/pricingRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));


// Connect to database
connectDB();

// Default route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
