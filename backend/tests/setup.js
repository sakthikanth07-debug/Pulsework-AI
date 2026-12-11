import mongoose from "mongoose";

const TEST_MONGO_URI =
    process.env.TEST_MONGO_URI || "mongodb://127.0.0.1:27017/sms_test";

export const connectTestDB = async () => {
    await mongoose.connect(TEST_MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
    });
};

export const clearTestDB = async () => {
    if (mongoose.connection.readyState === 1) {
        await mongoose.connection.dropDatabase();
    }
};

export const closeTestDB = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
};
