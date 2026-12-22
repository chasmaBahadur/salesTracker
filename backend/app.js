const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const saleRouter = require("./routes/salesRoutes");

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.DATABASE)
  .then(() => console.log("DB Connection Successful"))
  .catch("Not successful");

app.get("/", (req, res) => {
  res.send("You fetched sales Data");
});

app.use("/api/v1/sales", saleRouter);

module.exports = app;
