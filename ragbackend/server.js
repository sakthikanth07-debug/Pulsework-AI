import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";

const defaultOrigins = ["http://localhost:5173"];

function getAllowedOrigins() {
    const envOrigins = (process.env.CLIENT_URL || "")
        .split(",")
        .map((origin) => origin.trim().replace(/\/+$/, ""))
        .filter(Boolean);

    return [...new Set([...defaultOrigins, ...envOrigins])];
}

const app = express();
app.use(cors({
    origin(origin, callback) {
        if (!origin || getAllowedOrigins().includes(origin.replace(/\/+$/, ""))) {
            return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true
}));
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({ success: true, message: "RAG backend is running" });
});

app.use("/api/documents", documentRoutes);

app.use((err, req, res, next) => {
    console.error("Server error:", err.message);
    const statusCode = err.name === "MulterError" || err.message === "Only PDF files allowed" ? 400 : (err.statusCode || 500);
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on ${PORT}`);
    });
});
