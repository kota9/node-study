import express from "express"

import {
    registerController,
    loginController
} from "../controllers/auth.controller.js";

import validate from "../middlewares/validate.middleware.js";

import {
    registerRules,
    loginRules
} from "../validators/auth.validator.js"

const router = express.Router();

// 회원가입
router.post(
    "/register",
    registerRules,
    validate,
    registerController
);

// 로그인
router.post(
    "/login",
    loginRules,
    validate,
    loginController
);

export default router;
