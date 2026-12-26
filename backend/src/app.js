const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "AI Interview Assistant API is running"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        service: "AI Interview Assistant",
        status: "Healthy"
    });
});

module.exports = app;