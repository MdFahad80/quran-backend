const Surah = require("./surah.model");
const Ayah = require("../ayah/ayah.model");

const getAllSurahs = async () => {
  return Surah.find({}, { __v: 0, createdAt: 0, updatedAt: 0 }).sort({ number: 1 }).lean();
};

const getSurahByNumber = async (number) => {
  const surah = await Surah.findOne({ number }, { __v: 0, createdAt: 0, updatedAt: 0 }).lean();
  if (!surah) return null;

  const ayahs = await Ayah.find(
    { surah_number: number },
    { __v: 0, createdAt: 0, updatedAt: 0 }
  )
    .sort({ ayah_number: 1 })
    .lean();

  return { ...surah, ayahs };
};

module.exports = { getAllSurahs, getSurahByNumber };
