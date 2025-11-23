import express from "express";
import routes from "./routes.js";
import cors from 'cors';
// TODO: complete me (loading the necessary packages)

const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173/";
const corsOptions = {
    origin: FRONTEND_URL,
    credential: true,
};

// TODO: complete me (CORS)
app.use(cors(corsOptions));
app.use(express.json());
app.use('', routes);

export default app;