import mongoose from "mongoose";
import dns from "node:dns";

if (process.platform === "win32") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

// Connect to MongoDB Atlas (or fallback test DB) using isolated test database
export const connectTestDB = async () => {
  const mongoURI = process.env.MONGO_URI || process.env.TEST_MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is missing");
  }

  await mongoose.connect(mongoURI, {
    dbName: "sms_test",
    serverSelectionTimeoutMS: 10000,
  });
};

// Clear test data before each test
export const clearTestDB = async () => {
  if (mongoose.connection.readyState === 1) {
    const collections = await mongoose.connection.db.collections();
    for (const collection of collections) {
      await collection.deleteMany({});
    }
  }
};

// Disconnect after all tests
export const closeTestDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};
