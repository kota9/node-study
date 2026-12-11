import {
    describe,
    test,
    expect,
    beforeEach,
    jest
} from '@jest/globals';

import express from 'express';

import request from 'supertest';


// ===================================
// 1. Repository Mock 생성
// ===================================

const mockRepository = {
    findAllUsers: jest.fn(),
    findUserById: jest.fn(),
    createUser: jest.fn(),
    updateUser: jest.fn(),
    deleteUser: jest.fn(),

    findByEmail: jest.fn(),
    createWithPassword: jest.fn(),
    findPublicById: jest.fn()
};


// 로그인 사용자 조회 Service Mock
const mockGetProfileById = jest.fn();


// ===================================
// 2. Repository Mock 등록
// ===================================

jest.unstable_mockModule(
    '../../src/repositories/user.repository.js',
    () => mockRepository
);


// ===================================
// 3. Service Mock 등록
// ===================================

jest.unstable_mockModule(
    '../../src/services/user.service.js',
    () => ({
        getProfileById: mockGetProfileById
    })
);


// ===================================
// 4. 인증 라우터 격리
// ===================================

jest.unstable_mockModule(
    '../../src/routes/auth.routes.js',
    () => ({
        default: express.Router()
    })
);


// ===================================
// 5. Express App 동적 import
// ===================================

const { default: app } = await import(
    '../../src/app.js'
);


// ===================================
// 6. API 통합 테스트
// ===================================

describe('User API 통합 테스트', () => {

    beforeEach(() => {
        jest.resetAllMocks();
    });


    // --------------------------------
    // GET /api/users
    // --------------------------------

    test('회원 목록 조회 성공', async () => {

        const mockUsers = [
            {
                id: 1,
                name: '홍길동',
                email: 'hong@test.com'
            },
            {
                id: 2,
                name: '김개발',
                email: 'kim@test.com'
            }
        ];

        mockRepository.findAllUsers.mockResolvedValue(mockUsers);

        const response = await request(app)
            .get('/api/users');

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            success: true,
            data: mockUsers
        });

    });


    // --------------------------------
    // GET /api/users/:id
    // --------------------------------

    test('회원 상세 조회 성공', async () => {

        const mockUser = {
            id: 1,
            name: '홍길동',
            email: 'hong@test.com'
        };

        mockRepository.findUserById.mockResolvedValue(mockUser);

        const response = await request(app)
            .get('/api/users/1');

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            success: true,
            data: mockUser
        });

        expect(mockRepository.findUserById)
            .toHaveBeenCalledWith(1);

    });


    test('잘못된 회원 ID를 전달하면 400을 반환한다', async () => {

        const response = await request(app)
            .get('/api/users/abc');

        expect(response.status).toBe(400);

        expect(response.body.success).toBe(false);

        // DB 조회를 실행하지 않아야 한다
        expect(mockRepository.findUserById)
            .not.toHaveBeenCalled();

    });


    test('존재하지 않는 회원을 조회하면 404를 반환한다', async () => {

        mockRepository.findUserById.mockResolvedValue(null);

        const response = await request(app)
            .get('/api/users/999');

        expect(response.status).toBe(404);

        expect(response.body.success).toBe(false);

    });


    // --------------------------------
    // POST /api/users
    // --------------------------------

    test('회원 등록 성공', async () => {

        const mockUser = {
            id: 10,
            name: '홍길동',
            email: 'hong@test.com'
        };

        mockRepository.createUser.mockResolvedValue(mockUser);

        const response = await request(app)
            .post('/api/users')
            .send({
                name: ' 홍길동 ',
                email: ' hong@test.com '
            });

        expect(response.status).toBe(201);

        expect(response.body).toEqual({
            success: true,
            data: mockUser
        });

        expect(mockRepository.createUser)
            .toHaveBeenCalledWith(
                '홍길동',
                'hong@test.com'
            );

    });


    test('회원 등록 시 필수값이 누락되면 400을 반환한다', async () => {

        const response = await request(app)
            .post('/api/users')
            .send({
                name: '',
                email: 'hong@test.com'
            });

        expect(response.status).toBe(400);

        expect(response.body.success).toBe(false);

        expect(mockRepository.createUser)
            .not.toHaveBeenCalled();

    });


    // --------------------------------
    // PUT /api/users/:id
    // --------------------------------

    test('회원 정보 수정 성공', async () => {

        const mockUser = {
            id: 1,
            name: '변경 이름',
            email: 'new@test.com'
        };

        mockRepository.updateUser.mockResolvedValue(mockUser);

        const response = await request(app)
            .put('/api/users/1')
            .send({
                name: ' 변경 이름 ',
                email: ' new@test.com '
            });

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            success: true,
            data: mockUser
        });

        expect(mockRepository.updateUser)
            .toHaveBeenCalledWith(
                1,
                '변경 이름',
                'new@test.com'
            );

    });


    test('존재하지 않는 회원 수정 시 404를 반환한다', async () => {

        mockRepository.updateUser.mockResolvedValue(null);

        const response = await request(app)
            .put('/api/users/999')
            .send({
                name: '변경 이름',
                email: 'new@test.com'
            });

        expect(response.status).toBe(404);

        expect(response.body.success).toBe(false);

    });


    // --------------------------------
    // DELETE /api/users/:id
    // --------------------------------

    test('회원 삭제 성공', async () => {

        mockRepository.deleteUser.mockResolvedValue(true);

        const response = await request(app)
            .delete('/api/users/1');

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            success: true,
            message: '사용자가 삭제되었습니다.'
        });

        expect(mockRepository.deleteUser)
            .toHaveBeenCalledWith(1);

    });


    test('존재하지 않는 회원 삭제 시 404를 반환한다', async () => {

        mockRepository.deleteUser.mockResolvedValue(false);

        const response = await request(app)
            .delete('/api/users/999');

        expect(response.status).toBe(404);

        expect(response.body.success).toBe(false);

    });


    test('잘못된 회원 ID로 삭제 요청 시 400을 반환한다', async () => {

        const response = await request(app)
            .delete('/api/users/abc');

        expect(response.status).toBe(400);

        expect(mockRepository.deleteUser)
            .not.toHaveBeenCalled();

    });

});