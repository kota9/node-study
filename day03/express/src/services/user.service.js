import userRepository from '../repositories/user.repository.js';
import AppError from '../errors/app-error.js';

// 회원 목록 조회
const getUsers = async () => {

    return await userRepository.findAll();
};

// 회원 상세 조회
const getUserById = async (id) => {

    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new AppError('잘못된 회원 ID입니다.', 400);
    }

    const user = await userRepository.findById(userId);

    if (!user) {
        throw new AppError('회원을 찾을 수 없습니다.', 404);
    }

    return user;
};

// 회원 등록
const createUser = async (data) => {

    const name = typeof data?.name === 'string'
        ? data.name.trim()
        : '';

    const email = typeof data?.email === 'string'
        ? data.email.trim().toLowerCase()
        : '';

    if (!name || !email) {
        throw new AppError(
            '이름과 이메일은 필수 입력 항목입니다.',
            400
        );
    }

    if (!email.includes('@')) {
        throw new AppError(
            '올바른 이메일 형식이 아닙니다.',
            400
        );
    }

    const existingUser = await userRepository.findByEmail(email);

    if (existingUser) {
        throw new AppError(
            '이미 등록된 이메일입니다.',
            409
        );
    }

    return await userRepository.create({
        name,
        email
    });
};

// 회원 수정
const updateUser = async (id, data) => {

    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new AppError('잘못된 회원 ID입니다.', 400);
    }

    const user = await userRepository.findById(userId);

    if (!user) {
        throw new AppError('회원을 찾을 수 없습니다.', 404);
    }

    const updates = {};

    // 수정 가능한 필드만 허용
    if (data?.name !== undefined) {

        if (typeof data.name !== 'string' || !data.name.trim()) {
            throw new AppError('이름이 올바르지 않습니다.', 400);
        }

        updates.name = data.name.trim();
    }

    if (data?.email !== undefined) {

        if (
            typeof data.email !== 'string' ||
            !data.email.trim().includes('@')
        ) {
            throw new AppError('이메일이 올바르지 않습니다.', 400);
        }

        const email = data.email.trim().toLowerCase();

        const existingUser = await userRepository.findByEmail(email);

        if (existingUser && existingUser.id !== userId) {
            throw new AppError('이미 등록된 이메일입니다.', 409);
        }

        updates.email = email;
    }

    if (Object.keys(updates).length === 0) {
        throw new AppError('수정할 회원 정보가 없습니다.', 400);
    }

    return await userRepository.update(userId, updates);
};

// 회원 삭제
const deleteUser = async (id) => {

    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new AppError('잘못된 회원 ID입니다.', 400);
    }

    const user = await userRepository.findById(userId);

    if (!user) {
        throw new AppError('회원을 찾을 수 없습니다.', 404);
    }

    return await userRepository.remove(userId);
};

export default {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
