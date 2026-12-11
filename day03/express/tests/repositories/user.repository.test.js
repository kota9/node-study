import {
    describe,
    test,
    expect,
    beforeEach,
    jest
} from '@jest/globals';


// ===================================
// 1. DB Pool Mock 생성
// ===================================

const mockPool = {
    execute: jest.fn(),
    getConnection: jest.fn()
};


// ===================================
// 2. DB 모듈 Mock 등록
// ===================================

jest.unstable_mockModule(
    '../../src/config/db.js',
    () => ({
        default: mockPool
    })
);


// ===================================
// 3. Repository 동적 import
// ===================================

const userRepository = await import(
    '../../src/repositories/user.repository.js'
);


// ===================================
// 4. 테스트 시작
// ===================================

describe('UserRepository 테스트', () => {

    beforeEach(() => {
        jest.resetAllMocks();
    });


    // --------------------------------
    // 회원 전체 조회
    // --------------------------------

    test('회원 전체 목록을 조회한다', async () => {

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

        mockPool.execute.mockResolvedValue([
            mockUsers,
            []
        ]);

        const result = await userRepository.findAllUsers();

        expect(result).toEqual(mockUsers);

        expect(mockPool.execute)
            .toHaveBeenCalledTimes(1);

        expect(mockPool.execute)
            .toHaveBeenCalledWith(
                expect.stringContaining('FROM users')
            );

    });


    // --------------------------------
    // 회원 상세 조회
    // --------------------------------

    test('회원 ID로 상세 정보를 조회한다', async () => {

        const mockUser = {
            id: 1,
            name: '홍길동',
            email: 'hong@test.com'
        };

        mockPool.execute.mockResolvedValue([
            [mockUser],
            []
        ]);

        const result = await userRepository.findUserById(1);

        expect(result).toEqual(mockUser);

        expect(mockPool.execute)
            .toHaveBeenCalledWith(
                expect.stringContaining('WHERE id = ?'),
                [1]
            );

    });


    test('존재하지 않는 회원은 null을 반환한다', async () => {

        mockPool.execute.mockResolvedValue([
            [],
            []
        ]);

        const result = await userRepository.findUserById(999);

        expect(result).toBeNull();

    });


    // --------------------------------
    // 회원 등록 및 트랜잭션
    // --------------------------------

    test('회원과 프로필을 트랜잭션으로 등록한다', async () => {

        // DB Connection Mock
        const mockConnection = {
            beginTransaction: jest.fn(),
            execute: jest.fn()
                .mockResolvedValueOnce([
                    { insertId: 10 },
                    []
                ])
                .mockResolvedValueOnce([
                    { affectedRows: 1 },
                    []
                ]),
            commit: jest.fn(),
            rollback: jest.fn(),
            release: jest.fn()
        };

        mockPool.getConnection.mockResolvedValue(mockConnection);

        const result = await userRepository.createUser(
            '홍길동',
            'hong@test.com'
        );

        // 반환 결과 확인
        expect(result).toEqual({
            id: 10,
            name: '홍길동',
            email: 'hong@test.com'
        });

        // 트랜잭션 시작 확인
        expect(mockConnection.beginTransaction)
            .toHaveBeenCalledTimes(1);

        // 사용자 및 프로필 INSERT 확인
        expect(mockConnection.execute)
            .toHaveBeenCalledTimes(2);

        // 트랜잭션 커밋 확인
        expect(mockConnection.commit)
            .toHaveBeenCalledTimes(1);

        // 롤백은 발생하지 않아야 함
        expect(mockConnection.rollback)
            .not.toHaveBeenCalled();

        // Connection 반환 확인
        expect(mockConnection.release)
            .toHaveBeenCalledTimes(1);

    });


    test('프로필 등록 실패 시 트랜잭션을 롤백한다', async () => {

        const mockConnection = {
            beginTransaction: jest.fn(),
            execute: jest.fn()
                .mockResolvedValueOnce([
                    { insertId: 10 },
                    []
                ])
                .mockRejectedValueOnce(
                    new Error('프로필 등록 실패')
                ),
            commit: jest.fn(),
            rollback: jest.fn(),
            release: jest.fn()
        };

        mockPool.getConnection.mockResolvedValue(mockConnection);

        await expect(
            userRepository.createUser(
                '홍길동',
                'hong@test.com'
            )
        ).rejects.toThrow('프로필 등록 실패');

        // 롤백 확인
        expect(mockConnection.rollback)
            .toHaveBeenCalledTimes(1);

        // 커밋되지 않아야 함
        expect(mockConnection.commit)
            .not.toHaveBeenCalled();

        // 오류가 발생해도 연결을 반환해야 함
        expect(mockConnection.release)
            .toHaveBeenCalledTimes(1);

    });


    // --------------------------------
    // 회원 수정
    // --------------------------------

    test('회원 정보를 수정하고 수정된 정보를 반환한다', async () => {

        const mockUser = {
            id: 1,
            name: '변경 이름',
            email: 'new@test.com'
        };

        mockPool.execute
            // UPDATE 실행 결과
            .mockResolvedValueOnce([
                { affectedRows: 1 },
                []
            ])
            // findUserById 조회 결과
            .mockResolvedValueOnce([
                [mockUser],
                []
            ]);

        const result = await userRepository.updateUser(
            1,
            '변경 이름',
            'new@test.com'
        );

        expect(result).toEqual(mockUser);

        expect(mockPool.execute)
            .toHaveBeenCalledTimes(2);

    });


    // --------------------------------
    // 회원 삭제
    // --------------------------------

    test('회원 삭제 성공 시 true를 반환한다', async () => {

        mockPool.execute.mockResolvedValue([
            { affectedRows: 1 },
            []
        ]);

        const result = await userRepository.deleteUser(1);

        expect(result).toBe(true);

        expect(mockPool.execute)
            .toHaveBeenCalledWith(
                expect.stringContaining('DELETE FROM users'),
                [1]
            );

    });


    test('삭제할 회원이 없으면 false를 반환한다', async () => {

        mockPool.execute.mockResolvedValue([
            { affectedRows: 0 },
            []
        ]);

        const result = await userRepository.deleteUser(999);

        expect(result).toBe(false);

    });


    // --------------------------------
    // 이메일 조회
    // --------------------------------

    test('이메일로 회원 정보를 조회한다', async () => {

        const mockUser = {
            id: 1,
            name: '홍길동',
            email: 'hong@test.com',
            password_hash: 'hashed-password',
            role: 'user'
        };

        mockPool.execute.mockResolvedValue([
            [mockUser],
            []
        ]);

        const result = await userRepository.findByEmail(
            'hong@test.com'
        );

        expect(result).toEqual(mockUser);

        expect(mockPool.execute)
            .toHaveBeenCalledWith(
                expect.stringContaining('WHERE email = ?'),
                ['hong@test.com']
            );

    });

});