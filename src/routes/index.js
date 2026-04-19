const express = require("express");
const router = express.Router();

const surahRoutes = require("../modules/surah/surah.route");
const ayahRoutes = require("../modules/ayah/ayah.route");

router.use("/surahs", surahRoutes);
router.use("/ayahs", ayahRoutes);

// Health check
router.get("/health", (req, res) => {
  res.json({ success: true, message: "Quran API is running 🕌", timestamp: new Date().toISOString() });
});

module.exports = router;
