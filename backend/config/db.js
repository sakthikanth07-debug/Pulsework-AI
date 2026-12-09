import mongoose from "mongoose";

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);


const connectDB = async () => {

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");
    console.log("Database Name:", mongoose.connection.name);

};

export default connectDB;
