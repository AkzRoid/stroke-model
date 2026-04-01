import fetch from 'node-fetch';
import Prediction from '../models/Prediction.js';

// PREDICT STROKE
export const predictStroke = async (req, res) => {
  try {
    const data = req.body;

    // Machine Learning service URL
    const mlURL = process.env.ML_SERVICE_URL || 'http://ml_service:5001';

    // Send data to ML model
    const response = await fetch(`${mlURL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    // ML service may return an array → get first element
    const output = Array.isArray(result) ? result[0] : result;

    // Save prediction in database
    await Prediction.create({
      ...data,
      user: req.user._id,
      stroke_risk: output.stroke_risk,
      probability: output.probability,
    });

    // Response
    res.json(output);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET USER PREDICTION HISTORY
export const getHistory = async (req, res) => {
  try {
    const predictions = await Prediction.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(predictions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
