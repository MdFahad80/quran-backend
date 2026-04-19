const mongoose = require("mongoose");

const ayahSchema = new mongoose.Schema(
  {
    surah_number: {
      type: Number,
      required: true,
      min: 1,
      max: 114,
    },
    ayah_number: {
      type: Number,
      required: true,
      min: 1,
    },
    arabic_text: {
      type: String,
      required: true,
      trim: true,
    },
    translation: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Compound index for fast surah lookups
ayahSchema.index({ surah_number: 1, ayah_number: 1 }, { unique: true });

// Full-text index for translation search
ayahSchema.index({ translation: "text" });

module.exports = mongoose.model("Ayah", ayahSchema);
