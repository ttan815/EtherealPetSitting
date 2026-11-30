// Configures and starts the Express API server.
import createAccountRoutes from "./routes/create-account-routes.js";
import loginAccountRoutes from "./routes/login-account-routes.js";
import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv"
import cors from "cors" // Remove this later, For testing
import session from "express-session";
import MongoStore from "connect-mongo";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5002;
const HOST = "0.0.0.0";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const KEEP_ALIVE_INTERVAL_MS = 13 * 60 * 1000;
const HEALTH_CHECK_URL = `${(process.env.BACKEND_URL || `http://127.0.0.1:${PORT}`).replace(/\/$/, "")}/health`;

connectDB();

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true, // Tells the browser to include cookies when making a request.
  })
);

app.use(express.json());

// Use for Self Ping, Remove this Later
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
// ========

// Configure the session
app.use(session({
  name: "session_id",
  secret: process.env.SESSION_SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // Change .env to be production once finished with testing.
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24, // Sets session length for a day
  }
}))
app.use("/api/create-account", createAccountRoutes);
app.use("/api/login-account", loginAccountRoutes)
app.listen(PORT, HOST, run);

// Self Ping to Keep Server Alive
// Remove this Later
setInterval(async () => {
  try {
    const response = await fetch(HEALTH_CHECK_URL);
    if (!response.ok) {
      console.warn(`Keep-alive ping returned HTTP ${response.status}`);
    }
  } catch (error) {
    console.warn("Keep-alive ping failed:", error.message);
  }
}, KEEP_ALIVE_INTERVAL_MS);
// =============================

function run() {
  console.log(`Server running on ${HOST}:${PORT}`);
}