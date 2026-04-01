import mongoose from 'mongoose';

const PredictionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Input fields
    age: Number,
    hypertension: Number,
    heart_disease: Number,
    avg_glucose_level: Number,
    bmi: Number,
    smoking: Number,

    // Output from ML model
    stroke_risk: String,
    probability: Number,

    createdAt: {
      type: Date,
      default: Date.now,
    },
  }
);

export default mongoose.model('Prediction', PredictionSchema);
