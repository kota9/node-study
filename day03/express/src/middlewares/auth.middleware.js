import jwt from "jsonwebtoken";
import AppError from "../errors/app-error.js";

const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    // Authorization 헤더 확인
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(
            new AppError("인증이 필요합니다.", 401)
        );
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        return next(
            new AppError("인증 토큰이 없습니다.", 401)
        );
    }

    try {

        // JWT 검증
        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET,
            {
                algorithms: ["HS256"],
                issuer: "node-study-api"
            }
        );

        // 인증된 사용자 정보 저장
        req.user = {
            id: decoded.sub,
            role: decoded.role
        };

        next();

    } catch (error) {

        next(
            new AppError(
                "유효하지 않거나 만료된 토큰입니다.",
                401
            )
        );

    }
};

export default authMiddleware;
