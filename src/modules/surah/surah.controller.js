const surahService = require("./surah.service");
const { sendSuccess, sendError } = require("../../utils/response");

const getAllSurahs = async (req, res) => {
  try {
    const surahs = await surahService.getAllSurahs();
    return sendSuccess(res, {
      message: "Surahs fetched successfully",
      data: surahs,
      meta: { total: surahs.length },
    });
  } catch (err) {
    return sendError(res, { message: "Failed to fetch surahs", error: err.message });
  }
};

const getSurahByNumber = async (req, res) => {
  try {
    const number = parseInt(req.params.number, 10);

    if (isNaN(number) || number < 1 || number > 114) {
      return sendError(res, {
        statusCode: 400,
        message: "Surah number must be a valid integer between 1 and 114",
      });
    }

    const surah = await surahService.getSurahByNumber(number);
    if (!surah) {
      return sendError(res, { statusCode: 404, message: `Surah number ${number} not found` });
    }

    return sendSuccess(res, {
      message: `Surah ${surah.name_en} fetched successfully`,
      data: surah,
    });
  } catch (err) {
    return sendError(res, { message: "Failed to fetch surah", error: err.message });
  }
};

module.exports = { getAllSurahs, getSurahByNumber };
