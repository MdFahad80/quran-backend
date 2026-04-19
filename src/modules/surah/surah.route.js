const express = require("express");
const router = express.Router();
const surahController = require("./surah.controller");

/**
 * @swagger
 * /api/surahs:
 *   get:
 *     summary: Get all 114 Surahs
 *     tags: [Surahs]
 *     responses:
 *       200:
 *         description: List of all Surahs returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Surah'
 *                     meta:
 *                       $ref: '#/components/schemas/PaginationMeta'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/", surahController.getAllSurahs);

/**
 * @swagger
 * /api/surahs/{number}:
 *   get:
 *     summary: Get a single Surah with all its Ayahs
 *     tags: [Surahs]
 *     parameters:
 *       - in: path
 *         name: number
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 114
 *         description: Surah number (1–114)
 *         example: 1
 *     responses:
 *       200:
 *         description: Surah with all Ayahs returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/SurahWithAyahs'
 *       400:
 *         description: Invalid surah number
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Surah not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:number", surahController.getSurahByNumber);

module.exports = router;
