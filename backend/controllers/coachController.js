const Coach = require("../models/Coach");

exports.getAllCoaches = async (req, res) => {
  try {
    const coaches = await Coach.find({ active: true });
    res.json(coaches);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch coaches" });
  }
};

exports.createCoach = async (req, res) => {
  try {
    const coach = await Coach.create(req.body);
    res.json({ message: "Coach created", coach });
  } catch (error) {
    res.status(500).json({ error: "Failed to create coach" });
  }
};
