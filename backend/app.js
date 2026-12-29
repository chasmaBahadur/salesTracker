const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
require("dotenv").config();
var cookieParser = require("cookie-parser");

const { rateLimit } = require("express-rate-limit");
const saleRouter = require("./routes/salesRoutes");
const authRoutes = require("./routes/authRoutes");
const appError = require("./utils/appError");
const mongoSanitize = require("express-mongo-sanitize");

const app = express();
app.set("trust proxy", 1);

// set Security HTTP headers
app.use(helmet());

const configuredOrigins = [
  ...(process.env.FRONTEND_URL || "").split(","),
  process.env.RENDER_EXTERNAL_URL,
  ...(process.env.NODE_ENV === "production" ? [] : ["http://localhost:5173"]),
].filter(Boolean);

const allowedOrigins = configuredOrigins
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) =>
    (/^https?:\/\//i.test(origin) ? origin : `https://${origin}`).replace(
      /\/$/,
      "",
    ),
  );

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: "draft-8", // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
  // store: ... , // Redis, Memcached, etc. See below.
  message: "Too many requests from this IP, please try again in 15 min",
});

app.use("/api", limiter);

// data sanitzation against sql injection
app.use(express.json());

app.use(cookieParser());

app.use((req, res, next) => {
  Object.defineProperty(req, "query", {
    configurable: true,
    enumerable: true,
    value: req.query,
    writable: true,
  });
  next();
});
app.use(mongoSanitize());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/sales", saleRouter);
app.use("/api/auth", authRoutes);

const frontendDist = path.join(__dirname, "../frontend/dist");
app.use(express.static(frontendDist));
app.use((req, res, next) => {
  if (
    req.method !== "GET" ||
    req.path === "/api" ||
    req.path.startsWith("/api/")
  ) {
    next();
    return;
  }

  res.sendFile(path.join(frontendDist, "index.html"), (error) => {
    if (error) {
      next(error);
    }
  });
});

app.use(appError);

module.exports = app;
