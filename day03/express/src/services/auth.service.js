import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
    findByEmail,
    createWithPassword
} from "../repositories/user.repository.js";

import AppError from "../errors/app-error.js";

// 회원가입
export const register = async ({
    name,
    email,
    password
}) => {

    // 이메일 중복 확인
    const existingUser = await findByEmail(email);

    if (existingUser) {
        throw new AppError(
            "이미 사용 중인 이메일입니다.",
            409
        );
    }

    // 비밀번호 해싱
    const passwordHash = await bcrypt.hash(password, 12);

    try {

        // 사용자 등록
        const user = await createWithPassword({
            name,
            email,
            passwordHash
        });

        return user;

    } catch (error) {

        // 동시 요청으로 인한 이메일 중복도 처리
        if (error.code === "ER_DUP_ENTRY") {
            throw new AppError(
                "이미 사용 중인 이메일입니다.",
                409
            );
        }

        throw error;
    }
};

// 로그인
export const login = async ({
    email,
    password
}) => {

    // 이메일로 사용자 조회
    const user = await findByEmail(email);

    // 비밀번호 검증
    const isMatch = user?.password_hash
        ? await bcrypt.compare(
            password,
            user.password_hash
        )
        : false;

    if (!isMatch) {
        throw new AppError(
            "이메일 또는 비밀번호가 올바르지 않습니다.",
            401
        );
    }

    // JWT Access Token 생성
    const accessToken = jwt.sign(
        {
            role: user.role
        },
        process.env.JWT_ACCESS_SECRET,
        {
            algorithm: "HS256",
            subject: String(user.id),
            expiresIn: "15m",
            issuer: "node-study-api"
        }
    );

    return {
        accessToken,
        tokenType: "Bearer",
        expiresIn: 900
    };
};
