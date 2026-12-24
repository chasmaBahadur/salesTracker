const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const saleRouter = require("./routes/salesRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);

mongoose
  .connect(process.env.DATABASE)
  .then(() => console.log("DB Connection Successful"))
  .catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
  });

app.get("/", (req, res) => {
  res.send("You fetched sales Data");
});

app.use("/api/v1/sales", saleRouter);

app.use(errorHandler);

module.exports = app;
