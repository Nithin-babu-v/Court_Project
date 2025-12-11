const Court = require("../models/Court");

exports.getAllCourts = async (req, res) => {
  try {
    const courts = await Court.find({ active: true });
    res.json(courts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch courts" });
  }
};

exports.createCourt = async (req, res) => {
  try {
    const court = await Court.create(req.body);
    res.json({ message: "Court created", court });
  } catch (error) {
    res.status(500).json({ error: "Failed to create court" });
  }
};
