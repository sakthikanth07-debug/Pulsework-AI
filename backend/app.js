import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';
import aiRouter from './route/aiRouter.js';

const defaultOrigins = ['http://localhost:5173'];

export function getAllowedOrigins() {
    const envOrigins = (process.env.CLIENT_URL || '')
        .split(',')
        .map((origin) => origin.trim().replace(/\/+$/, ''))
        .filter(Boolean);

    return [...new Set([...defaultOrigins, ...envOrigins])];
}

export function isOriginAllowed(origin, callback) {
    if (!origin) {
        return callback(null, true);
    }

    const normalizedOrigin = origin.replace(/\/+$/, '');
    if (getAllowedOrigins().includes(normalizedOrigin)) {
        return callback(null, true);
    }

    return callback(new Error(`CORS blocked for origin: ${origin}`));
}

const app = express();
app.set('trust proxy', 1);

app.use(cors({
    origin: isOriginAllowed,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use("/api/students", studentRouter);
app.use("/api/ai", aiRouter);

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Pulsework API running"
    });
});

app.get('/api/student', (req, res) => {
    res.json({ message: "Student API" });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

app.get('/api/test', (req, res, next) => {
    next(new Error("Internal Server Error(Demo)"));
});

app.use(errorHandler);
export default app;