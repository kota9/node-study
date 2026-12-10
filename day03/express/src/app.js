import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

import requestLogger from "./middlewares/request-logger.middleware.js";
import notFound from "./middlewares/not-found.middleware.js";
import errorHandler from "./middlewares/error-handler.middleware.js";

const app = express();

// CORS 설정
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
}));

// JSON 요청 처리
app.use(express.json());

// 요청 로그
app.use(requestLogger);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// 존재하지 않는 API 처리
app.use(notFound);

// 공통 예외 처리
app.use(errorHandler);

export default app;
