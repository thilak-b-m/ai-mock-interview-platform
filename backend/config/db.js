import mongoose from "mongoose";

export default async function connectDB() {
  const uri =
    process.env.MONGO_URI ||
    process.env.MONGODB_URI ||
    process.env.MONGO_URL;

  const hasEnv =
    Boolean(process.env.MONGO_URI) ||
    Boolean(process.env.MONGODB_URI) ||
    Boolean(process.env.MONGO_URL);

  if (!hasEnv) {
    throw new Error(
      [
        "MongoDB connection failed: no Mongo URI environment variable found.",
        "Expected one of: MONGO_URI, MONGODB_URI, MONGO_URL.",
        "Ensure your .env file is in the project root and that the key name matches exactly.",
      ].join(" ")
    );
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}
