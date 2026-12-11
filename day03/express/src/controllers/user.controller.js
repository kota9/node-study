import * as userRepository from '../repositories/user.repository.js';
import { getProfileById } from "../services/user.service.js";

import asyncHandler from '../middlewares/async-handler.middleware.js';

// 사용자 전체 조회
export async function getUsers(req, res, next) {
    try {
        const users = await userRepository.findAllUsers();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        next(error);
    }
}

// 사용자 상세 조회
export async function getUser(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "올바른 사용자 ID를 입력해주세요."
            });
        }

        const user = await userRepository.findUserById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "사용자를 찾을 수 없습니다."
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
}

// 사용자 등록
export async function createUser(req, res, next) {
    try {
        const {name, email } = req.body;

        if (
            typeof name !=="string" ||
            !name.trim() ||
            typeof email !=="string" ||
            !email.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "이름과 이메일을 입력해주세요."
            });
        }

        const user = await userRepository.createUser(
            name.trim(),
            email.trim()
        );

        res.status(201).json({
            success: true,
            data: user
        })
    } catch (error) {
        next(error);
    }
}

// 사용자 수정
export async function updateUser(req, res, next) {
    try {
        const id = Number(req.params.id);
        const { name, email } = req.body;

        if (
            !Number.isSafeInteger(id) ||
            id <= 0 ||
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "올바른 사용자 ID와 정보를 입력해주세요."
            });
        }

        const user = await userRepository.updateUser(
            id,
            name.trim(),
            email.trim()
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "사용자를 찾을 수 없습니다."
            });
        }

        res.status(200).json({
            success: true,
            data: user
        })

    } catch (error) {
        next(error);
    }
}

// 사용자 삭제
export async function deleteUser(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "올바른 사용자 ID를 입력해주세요."
            });
        }

        const deleted = await userRepository.deleteUser(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "사용자를 찾을 수 없습니다."
            });
        }

        res.status(200).json({
            success: true,
            message: "사용자가 삭제되었습니다."
        });

    } catch (error) {
        next(error);
    }
}

// 로그인 사용자 정보 조회
export const getMe = asyncHandler(async (req, res) => {

    const user = await getProfileById(req.user.id);

    res.status(200).json({
        success: true,
        data: user
    });

});
