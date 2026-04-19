const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const routes = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// ── Security & Middleware ──────────────────────────────────────────────────────
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// ── Swagger UI ─────────────────────────────────────────────────────────────────
const swaggerUiOptions = {
  customCss: `
    /* ── Layout & Background ─────────────────────────────── */
    body { margin: 0; font-family: 'Segoe UI', system-ui, sans-serif; background: #0f1117; }
    .swagger-ui { background: #0f1117; }
    .swagger-ui .wrapper { padding: 0 24px; }

    /* ── Top Bar ─────────────────────────────────────────── */
    .swagger-ui .topbar { background: linear-gradient(135deg, #1a1d27 0%, #0f1117 100%); border-bottom: 1px solid #2a2d3e; padding: 14px 24px; }
    .swagger-ui .topbar .download-url-wrapper { display: none; }
    .swagger-ui .topbar-wrapper img { content: none; }
    .swagger-ui .topbar-wrapper::before { content: '🕌  Quran API'; color: #c9a84c; font-size: 22px; font-weight: 700; letter-spacing: .5px; }
    .swagger-ui .topbar-wrapper a span { display: none; }

    /* ── Info Block ──────────────────────────────────────── */
    .swagger-ui .info { margin: 32px 0 20px; }
    .swagger-ui .info .title { color: #e8d5a3; font-size: 28px; font-weight: 700; }
    .swagger-ui .info p, .swagger-ui .info li { color: #8b8fa8; }
    .swagger-ui .info a { color: #c9a84c; }
    .swagger-ui .info .base-url { color: #6b7a99; background: #1a1d27; border: 1px solid #2a2d3e; border-radius: 6px; padding: 6px 12px; font-size: 13px; }

    /* ── Scheme Container ────────────────────────────────── */
    .swagger-ui .scheme-container { background: #1a1d27; border: 1px solid #2a2d3e; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px; box-shadow: 0 2px 12px rgba(0,0,0,.3); }

    /* ── Tags (Section Headers) ──────────────────────────── */
    .swagger-ui .opblock-tag { color: #c9a84c !important; font-size: 17px; font-weight: 600; border-bottom: 1px solid #2a2d3e !important; padding-bottom: 10px; margin-top: 32px; }
    .swagger-ui .opblock-tag:hover { background: rgba(201,168,76,.05) !important; border-radius: 6px; }
    .swagger-ui .opblock-tag small { color: #6b7a99; font-size: 13px; }

    /* ── Operation Blocks ────────────────────────────────── */
    .swagger-ui .opblock { border-radius: 10px !important; border: 1px solid #2a2d3e !important; margin-bottom: 12px; background: #13161f !important; box-shadow: 0 2px 8px rgba(0,0,0,.25); transition: box-shadow .2s; }
    .swagger-ui .opblock:hover { box-shadow: 0 4px 16px rgba(201,168,76,.08); }
    .swagger-ui .opblock.is-open { border-color: #3a3d50 !important; }

    /* GET */
    .swagger-ui .opblock.opblock-get { border-left: 4px solid #3b82f6 !important; }
    .swagger-ui .opblock.opblock-get .opblock-summary-method { background: #1e3a5f !important; color: #60a5fa !important; }
    .swagger-ui .opblock.opblock-get .opblock-summary { background: rgba(59,130,246,.06) !important; }

    /* POST */
    .swagger-ui .opblock.opblock-post { border-left: 4px solid #10b981 !important; }
    .swagger-ui .opblock.opblock-post .opblock-summary-method { background: #064e3b !important; color: #34d399 !important; }

    /* PUT */
    .swagger-ui .opblock.opblock-put { border-left: 4px solid #f59e0b !important; }
    .swagger-ui .opblock.opblock-put .opblock-summary-method { background: #78350f !important; color: #fbbf24 !important; }

    /* DELETE */
    .swagger-ui .opblock.opblock-delete { border-left: 4px solid #ef4444 !important; }
    .swagger-ui .opblock.opblock-delete .opblock-summary-method { background: #7f1d1d !important; color: #f87171 !important; }

    .swagger-ui .opblock-summary-method { border-radius: 6px !important; font-weight: 700 !important; font-size: 13px !important; min-width: 70px; text-align: center; padding: 6px 10px !important; }
    .swagger-ui .opblock-summary-path { color: #d1d5e8 !important; font-size: 14px; font-weight: 500; }
    .swagger-ui .opblock-summary-description { color: #6b7a99 !important; font-size: 13px; }

    /* ── Expanded Body ───────────────────────────────────── */
    .swagger-ui .opblock-body pre { background: #0d0f18 !important; border: 1px solid #2a2d3e; border-radius: 8px; color: #a8b3cf; font-size: 13px; }
    .swagger-ui .opblock-section-header { background: #1a1d27 !important; border-bottom: 1px solid #2a2d3e; border-radius: 6px 6px 0 0; }
    .swagger-ui .opblock-section-header label { color: #8b8fa8 !important; font-weight: 600; font-size: 13px; }

    /* ── Parameters & Responses ──────────────────────────── */
    .swagger-ui table thead tr th { color: #6b7a99 !important; background: #1a1d27; border-bottom: 1px solid #2a2d3e; font-size: 12px; text-transform: uppercase; letter-spacing: .5px; }
    .swagger-ui table tbody tr td { color: #a8b3cf; border-bottom: 1px solid #1f2233; font-size: 13px; }
    .swagger-ui .response-col_status { color: #c9a84c; font-weight: 600; }
    .swagger-ui .response-col_description p { color: #8b8fa8; }
    .swagger-ui .parameter__name { color: #93c5fd !important; font-weight: 600; }
    .swagger-ui .parameter__type { color: #6b7a99 !important; }
    .swagger-ui .parameter__in { color: #c9a84c !important; font-size: 11px; font-style: italic; }

    /* ── Try-it-out & Execute ────────────────────────────── */
    .swagger-ui .btn.try-out__btn { background: transparent !important; border: 1px solid #3b82f6 !important; color: #60a5fa !important; border-radius: 6px; font-weight: 600; font-size: 13px; transition: all .2s; }
    .swagger-ui .btn.try-out__btn:hover { background: rgba(59,130,246,.12) !important; }
    .swagger-ui .btn.execute { background: linear-gradient(135deg, #c9a84c, #b8942e) !important; border: none !important; color: #0f1117 !important; border-radius: 6px !important; font-weight: 700 !important; box-shadow: 0 2px 8px rgba(201,168,76,.3); transition: all .2s; }
    .swagger-ui .btn.execute:hover { box-shadow: 0 4px 16px rgba(201,168,76,.45); transform: translateY(-1px); }
    .swagger-ui .btn.cancel { background: transparent !important; border: 1px solid #ef4444 !important; color: #f87171 !important; border-radius: 6px; font-weight: 600; }

    /* ── Input Fields ────────────────────────────────────── */
    .swagger-ui input[type=text], .swagger-ui textarea, .swagger-ui select { background: #0d0f18 !important; border: 1px solid #2a2d3e !important; color: #d1d5e8 !important; border-radius: 6px !important; font-size: 13px !important; }
    .swagger-ui input[type=text]:focus, .swagger-ui textarea:focus { border-color: #c9a84c !important; outline: none !important; box-shadow: 0 0 0 2px rgba(201,168,76,.15) !important; }

    /* ── Models Section ──────────────────────────────────── */
    .swagger-ui section.models { border: 1px solid #2a2d3e !important; border-radius: 10px; background: #13161f; margin-top: 32px; }
    .swagger-ui section.models .model-container { background: #0d0f18; border-radius: 6px; margin: 8px; }
    .swagger-ui .model-title { color: #c9a84c !important; }
    .swagger-ui .model { color: #a8b3cf !important; }
    .swagger-ui .prop-type { color: #60a5fa !important; }
    .swagger-ui .prop-format { color: #6b7a99 !important; }

    /* ── Scrollbar ────────────────────────────────────────── */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #0f1117; }
    ::-webkit-scrollbar-thumb { background: #2a2d3e; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: #3a3d50; }
  `,
  customSiteTitle: "Quran API Docs",
  swaggerOptions: { docExpansion: "list", defaultModelsExpandDepth: 1 },
};

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// Expose raw OpenAPI spec
app.get("/api/docs.json", (req, res) => res.json(swaggerSpec));

// ── API Routes ─────────────────────────────────────────────────────────────────
app.use("/api", routes);

// ── 404 & Error Handling ───────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
