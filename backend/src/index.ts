import express, { Express, Request, Response } from "express";
import cors from "cors";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import authRoutes from "./routes/auth";
import userRoutes from "./routes/users";
import servicesRoutes from "./routes/services";
import ordersRoutes from "./routes/orders";
import reviewsRoutes from "./routes/reviews";
import chatRoutes from "./routes/chat";
import paymentsRoutes from "./routes/payments";
import profileRoutes from "./routes/profile";
import adminRoutes from "./routes/admin";
import aiRoutes from "./routes/ai";
import { authMiddleware } from "./middleware/auth";
import { errorHandler } from "./middleware/validation";
import { logger } from "./utils/logger";

const app: Express = express();
const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: { origin: "*" },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  logger.http(req.method, req.path, res.statusCode);
  next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", authMiddleware, userRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/profile", authMiddleware, profileRoutes);
app.use("/api/orders", authMiddleware, ordersRoutes);
app.use("/api/reviews", authMiddleware, reviewsRoutes);
app.use("/api/chat", authMiddleware, chatRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/admin", authMiddleware, adminRoutes);
app.use("/api/ai", aiRoutes);

// Health check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

// Statistics endpoint
app.get("/api/stats", authMiddleware, (req: Request, res: Response) => {
  res.json({
    message: "Platform statistikasi",
    timestamp: new Date(),
  });
});

// Socket.IO for real-time chat
io.on("connection", (socket) => {
  console.log("Foydalanuvchi ulandi:", socket.id);

  socket.on("join-room", (roomId: string) => {
    socket.join(roomId);
    io.to(roomId).emit("user-joined", {
      userId: socket.id,
      timestamp: new Date(),
    });
    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });

  socket.on("send-message", (roomId: string, message: any) => {
    io.to(roomId).emit("receive-message", {
      from: socket.id,
      message: message.text,
      timestamp: new Date(),
    });
    console.log(`Message sent to room ${roomId}: ${message.text}`);
  });

  socket.on("typing", (roomId: string) => {
    socket.to(roomId).emit("user-typing", { userId: socket.id });
  });

  socket.on("stop-typing", (roomId: string) => {
    socket.to(roomId).emit("user-stop-typing", { userId: socket.id });
  });

  socket.on("disconnect", () => {
    console.log("Foydalanuvchi chiqdi:", socket.id);
    io.emit("user-disconnected", socket.id);
  });
});

// Error handling
app.use(errorHandler);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Route topilmadi" });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  logger.success(`Server ${PORT} portda ishlamoqda`);
  logger.info(`Health check: http://localhost:${PORT}/api/health`);
  logger.info(`Socket.IO ulangan`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  logger.warn("SIGTERM signali qabul qilindi. Server to'xtatilmoqda...");
  httpServer.close(() => {
    logger.success("Server to'xtatildi");
    process.exit(0);
  });
});
