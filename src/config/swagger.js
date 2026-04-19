const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Quran Web API",
      version: "1.0.0",
      description:
        "Production-ready REST API for the Quran Web Application. Provides Surahs, Ayahs, and full-text search across translations.",
      contact: {
        name: "Quran API Support",
        email: "support@quranapi.dev",
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}`,
        description: "Development server",
      },
    ],
    tags: [
      {
        name: "Surahs",
        description: "Endpoints for Quran chapters (Surahs)",
      },
      {
        name: "Ayahs",
        description: "Endpoints for Quran verses (Ayahs) and search",
      },
    ],
    components: {
      schemas: {
        Surah: {
          type: "object",
          properties: {
            _id: { type: "string", example: "665f1a2b3c4d5e6f7a8b9c0d" },
            number: { type: "integer", example: 1 },
            name_ar: { type: "string", example: "الفاتحة" },
            name_en: { type: "string", example: "Al-Fatihah" },
            total_ayahs: { type: "integer", example: 7 },
          },
        },
        Ayah: {
          type: "object",
          properties: {
            _id: { type: "string", example: "665f1a2b3c4d5e6f7a8b9c0e" },
            surah_number: { type: "integer", example: 1 },
            ayah_number: { type: "integer", example: 1 },
            arabic_text: {
              type: "string",
              example: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
            },
            translation: {
              type: "string",
              example:
                "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
            },
          },
        },
        SurahWithAyahs: {
          type: "object",
          properties: {
            _id: { type: "string" },
            number: { type: "integer", example: 1 },
            name_ar: { type: "string", example: "الفاتحة" },
            name_en: { type: "string", example: "Al-Fatihah" },
            total_ayahs: { type: "integer", example: 7 },
            ayahs: {
              type: "array",
              items: { $ref: "#/components/schemas/Ayah" },
            },
          },
        },
        AyahWithSurah: {
          type: "object",
          properties: {
            _id: { type: "string" },
            surah_number: { type: "integer" },
            ayah_number: { type: "integer" },
            arabic_text: { type: "string" },
            translation: { type: "string" },
            surah: { $ref: "#/components/schemas/Surah" },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Operation successful" },
            data: { type: "object" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Something went wrong" },
            error: { type: "string", example: "Error details (dev only)" },
          },
        },
        PaginationMeta: {
          type: "object",
          properties: {
            total: { type: "integer", example: 114 },
            page: { type: "integer", example: 1 },
            limit: { type: "integer", example: 10 },
            totalPages: { type: "integer", example: 12 },
          },
        },
      },
    },
  },
  apis: ["./src/modules/**/*.route.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
