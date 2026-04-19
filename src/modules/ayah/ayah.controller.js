const ayahService = require("./ayah.service");
const { sendSuccess, sendError } = require("../../utils/response");

const searchAyahs = async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;

    if (!q || !q.trim()) {
      return sendError(res, {
        statusCode: 400,
        message: 'Search query "q" is required and cannot be empty',
      });
    }

    const parsedPage = Math.max(1, parseInt(page, 10) || 1);
    const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));

    const { ayahs, total } = await ayahService.searchAyahs(q.trim(), {
      page: parsedPage,
      limit: parsedLimit,
    });

    if (!ayahs.length) {
      return sendSuccess(res, {
        message: `No ayahs found matching "${q}"`,
        data: [],
        meta: { total: 0, page: parsedPage, limit: parsedLimit, totalPages: 0 },
      });
    }

    return sendSuccess(res, {
      message: `Found ${total} ayah(s) matching "${q}"`,
      data: ayahs,
      meta: {
        total,
        page: parsedPage,
        limit: parsedLimit,
        totalPages: Math.ceil(total / parsedLimit),
      },
    });
  } catch (err) {
    return sendError(res, { message: "Search failed", error: err.message });
  }
};

module.exports = { searchAyahs };
