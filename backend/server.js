const mongoose = require("mongoose");
const app = require("./app");

const port = process.env.PORT || 3000;

const startServer = async () => {
  if (!process.env.DATABASE) {
    throw new Error("DATABASE environment variable is required");
  }
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is required");
  }
  if (
    process.env.NODE_ENV === "production" &&
    !process.env.FRONTEND_URL &&
    !process.env.RENDER_EXTERNAL_URL
  ) {
    throw new Error(
      "FRONTEND_URL or RENDER_EXTERNAL_URL is required in production",
    );
  }

  await mongoose.connect(process.env.DATABASE);
  console.log("DB Connection Successful");

  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
