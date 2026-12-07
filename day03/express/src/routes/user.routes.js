import express from "express";
import userController from "../controllers/user.controller.js";

const router = express.Router();

// 회원 목록 조회
router.get('/', userController.getUsers);

// 회원 상세 조회
router.get('/:id', userController.getUser);

// 회원 등록
router.post('/', userController.createUser);

// 회원 수정
router.patch('/:id', userController.updateUser);

// 회원 삭제
router.delete('/:id', userController.deleteUser);

export default router;