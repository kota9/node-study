import express from "express";

import userRouter from "./routes/user.routes.js";

import requestLogger from "./middlewares/request-logger.middleware.js";
import notFoundHandler from "./middlewares/not-found.middleware.js";
import errorHandler from "./middlewares/error-handler.middleware.js";

const app = express();

// JSON 요청 처리
app.use(express.json());

// 요청 로그
app.use(requestLogger);

// 회원 API
app.use('/api/users', userRouter);

// 존재하지 않는 API 처리
app.use(notFoundHandler);

// 공통 예외 처리
app.use(errorHandler);

export default app;
