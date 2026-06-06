import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import apiRoutes from "./routes/index.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ name: "ai_mock_interview API", ok: true });
});

app.use("/api", apiRoutes);

// health check for readiness (Mongo may not be connected yet)
app.get("/api/ready", (req, res) => {
  res.status(200).json({ ready: true });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;

let mongoStatus = { connected: false, error: null };

async function startServer() {
  app.listen(PORT, () => {
    console.log(`API server running on port ${PORT}`);
  });

  const maxRetries = Number(process.env.MONGO_CONNECT_RETRIES ?? 10);
  const retryDelayMs = Number(process.env.MONGO_CONNECT_RETRY_DELAY_MS ?? 3000);

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await connectDB();
      mongoStatus = { connected: true, error: null };
      console.log("MongoDB connection established.");
      return;
    } catch (err) {
      mongoStatus = { connected: false, error: err?.message ?? String(err) };
      console.error(
        `MongoDB connection attempt ${attempt}/${maxRetries} failed:`,
        err
      );

      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, retryDelayMs));
      }
    }
  }

  console.error("MongoDB connection failed after all retries.");
}

function safeMongoUriInfo(uri) {
  if (!uri) return null;

  // Attempt to redact credentials and keep only host/db for debugging
  // mongodb+srv://user:pass@host/...
  const redacted = uri.replace(/\/\/.*@/, "//<redacted>@");
  const parsed = redacted.split("/");
  const hostAndMaybeDb = parsed[2] ? parsed[2] : null; // after protocol and //
  return { redactedUri: redacted, hostHint: hostAndMaybeDb };
}

// expose a DB readiness flag
app.get("/api/ready", (req, res) => {
  res.status(200).json({
    ready: mongoStatus.connected,
    mongoConnected: mongoStatus.connected,
    mongoError: mongoStatus.error,
  });
});

app.get("/api/mongo-info", (req, res) => {
  const uri =
    process.env.MONGO_URI ||
    process.env.MONGODB_URI ||
    process.env.MONGO_URL;

  const envUsed = process.env.MONGO_URI
    ? "MONGO_URI"
    : process.env.MONGODB_URI
      ? "MONGODB_URI"
      : process.env.MONGO_URL
        ? "MONGO_URL"
        : null;

  res.status(200).json({
    envUsed,
    uriInfo: safeMongoUriInfo(uri),
    mongoConnected: mongoStatus.connected,
    mongoError: mongoStatus.error,
  });
});

startServer();
