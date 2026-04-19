require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📖 API Docs:  http://localhost:${PORT}/api/docs`);
    console.log(`❤️  Health:   http://localhost:${PORT}/api/health`);
  });
};

start();
