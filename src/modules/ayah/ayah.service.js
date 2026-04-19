const Ayah = require("./ayah.model");
const Surah = require("../surah/surah.model");

const searchAyahs = async (query, { page = 1, limit = 20 } = {}) => {
  const skip = (page - 1) * limit;

  // Use MongoDB $text search on the indexed translation field
  const filter = { $text: { $search: query } };

  const [ayahs, total] = await Promise.all([
    Ayah.find(filter, { score: { $meta: "textScore" }, __v: 0, createdAt: 0, updatedAt: 0 })
      .sort({ score: { $meta: "textScore" } })
      .skip(skip)
      .limit(limit)
      .lean(),
    Ayah.countDocuments(filter),
  ]);

  if (!ayahs.length) return { ayahs: [], total: 0 };

  // Enrich each ayah with its parent surah info
  const surahNumbers = [...new Set(ayahs.map((a) => a.surah_number))];
  const surahs = await Surah.find(
    { number: { $in: surahNumbers } },
    { __v: 0, createdAt: 0, updatedAt: 0 }
  ).lean();

  const surahMap = Object.fromEntries(surahs.map((s) => [s.number, s]));
  const enriched = ayahs.map((a) => ({ ...a, surah: surahMap[a.surah_number] || null }));

  return { ayahs: enriched, total };
};

module.exports = { searchAyahs };
