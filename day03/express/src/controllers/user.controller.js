import userService from '../services/user.service.js';

// 회원 목록 조회
const getUsers = async (req, res) => {

    const users = await userService.getUsers();

    res.status(200).json({
        data: users
    });
};

// 회원 상세 조회
const getUser = async (req, res) => {

    const user = await userService.getUserById(req.params.id);

    res.status(200).json({
        data: user
    });
};

// 회원 등록
const createUser = async (req, res) => {

    const user = await userService.createUser(req.body);

    res.status(201).json({
        message: '회원 등록 성공',
        data: user
    });
};

// 회원 수정
const updateUser = async (req, res) => {

    const user = await userService.updateUser(
        req.params.id,
        req.body
    );

    res.status(200).json({
        message: '회원 수정 성공',
        data: user
    });
};

// 회원 삭제
const deleteUser = async (req, res) => {

    await userService.deleteUser(req.params.id);

    res.status(204).send();
};

export default {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
};
