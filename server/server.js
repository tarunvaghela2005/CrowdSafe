const { initSocket } = require("./socket/socket");
const http = require("http");

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const frontendOrigins = (process.env.FRONTEND_URL || "http://localhost:5173").split(",").map(origin => origin.trim()).filter(Boolean);

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const reportRoutes = require("./routes/reportRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const testEmailRoutes = require("./routes/testEmailRoutes");

const aiRoutes = require("./routes/aiRoutes");

const rateLimiter = require("./middleware/rateLimiter");

const app = express();
const cors = require("cors");
app.use(
  cors({
    origin: frontendOrigins,
    credentials: true
  })
);

connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiters
const authLimiter = rateLimiter({ windowMs: 15 * 60 * 1000, max: 20, message: "Too many login/registration attempts. Please try again later." });
const aiLimiter = rateLimiter({ windowMs: 15 * 60 * 1000, max: 30, message: "AI API request limit reached. Please wait a few minutes." });

// Routes
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/email", testEmailRoutes);
app.use("/api/ai", aiLimiter, aiRoutes);
app.get("/", (req, res) => {
  res.send("CrowdSafe API is Running...");
});

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);


initSocket(server, frontendOrigins);


server.listen(PORT, () => {

  console.log(`🚀 Server running on port ${PORT}`);
});
