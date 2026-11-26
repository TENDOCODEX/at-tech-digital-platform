import authRoutes from "./routes/authRoutes";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testConnection } from "./config/database";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);


// Test route
app.get("/", (req, res) => {
    res.send("AT Tech Backend is running!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "AT Tech API is working",
        database: "PostgreSQL"
    });
});

// Start server
app.listen(PORT, async () => {
    console.log(`AT Tech server running on port ${PORT}`);
    await testConnection();
});
