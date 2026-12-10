import {
    register,
    login
} from "../services/auth.service.js";

import asyncHandler from "../middlewares/async-handler.middleware.js";

// 회원가입
export const registerController = asyncHandler(
    async (req, res) => {

        const user = await register(req.body);

        res.status(201).json({
            success: true,
            message: "회원가입이 완료되었습니다.",
            data: user
        });

    }
);

// 로그인
export const loginController = asyncHandler(
    async (req, res) => {

        const result = await login(req.body);

        res.status(200).json({
            success: true,
            message: "로그인 성공",
            data: result
        });

    }
);
