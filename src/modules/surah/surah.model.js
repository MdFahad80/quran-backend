const mongoose = require("mongoose");

const surahSchema = new mongoose.Schema(
  {
    number: {
      type: Number,
      required: true,
      unique: true, // creates index automatically
      min: 1,
      max: 114,
    },
    name_ar: {
      type: String,
      required: true,
      trim: true,
    },
    name_en: {
      type: String,
      required: true,
      trim: true,
    },
    total_ayahs: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true }
);

surahSchema.index({ name_en: "text" });

module.exports = mongoose.model("Surah", surahSchema);
