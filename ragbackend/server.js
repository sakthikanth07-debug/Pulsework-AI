import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";

const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/api/documents",documentRoutes)


const PORT=process.env.PORT || 5000;
connectDB().then(() => {
    app.listen(PORT,() => {
        console.log(`Server running on ${PORT}`)
    });
});

















