import { Router } from "express";

import {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} from "../controllers/user.controller.js";

import { getMe } from "../controllers/user.controller.js"

import authMiddleware from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = Router();

// 로그인 사용자 정보 조회
router.get(
    "/me",
    authMiddleware,
    getMe
);

// 관리자 전용 API
router.get(
    "/admin",
    authMiddleware,
    authorize("admin"),
    (req, res) => {

        res.status(200).json({
            success: true,
            message: "관리자 접근 성공"
        });

    }
);

router.get("/", getUsers);
router.get("/:id", getUser);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
