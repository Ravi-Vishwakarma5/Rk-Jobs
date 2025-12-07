import { MongoClient } from 'mongodb';

// MongoDB connection string
const MONGODB_URI =
  "mongodb+srv://ravivishwakarma9819_db_user:L9KPV8oiEROrCQxm@rk-jobportal.7nmnxel.mongodb.net/rk-jobPortal?appName=rk-jobPortal"

// MongoDB client
let cachedClient: MongoClient | null = null;
let cachedDb: any = null;

/**
 * Connect to MongoDB
 * @returns MongoDB client and database
 */
export async function connectToDatabase() {
  try {
    // Use cached connection if available
    if (cachedClient && cachedDb) {
      console.log("⚡ Using cached MongoDB connection");
      return { client: cachedClient, db: cachedDb };
    }

    const client = new MongoClient(MONGODB_URI);
    await client.connect();

    // 🔍 Ping MongoDB to check connection
    const db = client.db();
    await db.command({ ping: 1 });
    console.log("✅ MongoDB connected successfully!");

    // Cache
    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    throw new Error("Failed to connect to MongoDB");
  }
}

/**
 * Close MongoDB connection
 */
export async function closeDatabase() {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    console.log("🔌 MongoDB connection closed");
  }
}
