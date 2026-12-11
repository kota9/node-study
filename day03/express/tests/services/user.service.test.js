import {
    describe,
    test,
    expect,
    beforeEach,
    jest
} from '@jest/globals';


// ===================================
// 1. Repository Mock 함수 생성
// ===================================

const mockRepository = {
    findAllUsers: jest.fn(),
    findUserById: jest.fn(),
    findByEmail: jest.fn(),
    createUser: jest.fn(),
    updateUser: jest.fn(),
    deleteUser: jest.fn(),
    findPublicById: jest.fn()
};


// ===================================
// 2. Repository Mock 등록
// ===================================

jest.unstable_mockModule(
    '../../src/repositories/user.repository.js',
    () => mockRepository
);


// ===================================
// 3. 테스트 대상 Service import
// ===================================

const {
    default: userService,
    getProfileById
} = await import('../../src/services/user.service.js');


// ===================================
// 4. 테스트 시작
// ===================================

describe('UserService 테스트', () => {

    // 각 테스트 시작 전 Mock 초기화
    beforeEach(() => {
        jest.resetAllMocks();
    });


    // --------------------------------
    // 회원 목록 조회
    // --------------------------------

    test('회원 목록을 조회한다', async () => {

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

        const result = await userService.getUsers();

        expect(result).toEqual(mockUsers);

        expect(mockRepository.findAllUsers)
            .toHaveBeenCalledTimes(1);

    });


    // --------------------------------
    // 회원 상세 조회
    // --------------------------------

    test('정상적인 회원 ID로 회원을 조회한다', async () => {

        const mockUser = {
            id: 1,
            name: '홍길동',
            email: 'hong@test.com'
        };

        mockRepository.findUserById.mockResolvedValue(mockUser);

        const result = await userService.getUserById('1');

        expect(result).toEqual(mockUser);

        // 문자열 ID를 숫자로 변환했는지 확인
        expect(mockRepository.findUserById)
            .toHaveBeenCalledWith(1);

    });


    test.each([0, -1, 'abc', '1.5'])(
        '잘못된 회원 ID(%s)를 전달하면 오류가 발생한다',
        async (id) => {

            await expect(
                userService.getUserById(id)
            ).rejects.toThrow('잘못된 회원 ID입니다.');

            // 잘못된 ID는 Repository를 호출하지 않아야 한다
            expect(mockRepository.findUserById)
                .not.toHaveBeenCalled();

        }
    );


    test('존재하지 않는 회원을 조회하면 오류가 발생한다', async () => {

        mockRepository.findUserById.mockResolvedValue(null);

        await expect(
            userService.getUserById(999)
        ).rejects.toThrow('회원을 찾을 수 없습니다.');

    });


    // --------------------------------
    // 회원 등록
    // --------------------------------

    test('정상적인 회원 정보를 등록한다', async () => {

        const mockUser = {
            id: 10,
            name: '홍길동',
            email: 'hong@test.com'
        };

        mockRepository.findByEmail.mockResolvedValue(null);

        mockRepository.createUser.mockResolvedValue(mockUser);

        const result = await userService.createUser({
            name: ' 홍길동 ',
            email: ' HONG@TEST.COM '
        });

        expect(result).toEqual(mockUser);

        // 이름 공백 제거 및 이메일 소문자 변환 확인
        expect(mockRepository.findByEmail)
            .toHaveBeenCalledWith('hong@test.com');

        expect(mockRepository.createUser)
            .toHaveBeenCalledWith(
                '홍길동',
                'hong@test.com'
            );

    });


    test.each([
        [null, '이름과 이메일은 필수 입력 항목입니다.'],
        [{ name: '', email: 'test@test.com' }, '이름과 이메일은 필수 입력 항목입니다.'],
        [{ name: '홍길동', email: '' }, '이름과 이메일은 필수 입력 항목입니다.'],
        [{ name: '홍길동', email: 'invalid' }, '올바른 이메일 형식이 아닙니다.']
    ])(
        '잘못된 회원 정보(%s)를 전달하면 등록을 거부한다',
        async (data, message) => {

            await expect(
                userService.createUser(data)
            ).rejects.toThrow(message);

            expect(mockRepository.createUser)
                .not.toHaveBeenCalled();

        }
    );


    test('이미 등록된 이메일이면 회원 등록을 거부한다', async () => {

        mockRepository.findByEmail.mockResolvedValue({
            id: 5,
            name: '기존 회원',
            email: 'test@test.com'
        });

        await expect(
            userService.createUser({
                name: '홍길동',
                email: 'test@test.com'
            })
        ).rejects.toThrow('이미 등록된 이메일입니다.');

        expect(mockRepository.createUser)
            .not.toHaveBeenCalled();

    });


    // --------------------------------
    // 회원 수정
    // --------------------------------

    test('정상적인 회원 정보를 수정한다', async () => {

        const existingUser = {
            id: 1,
            name: '기존 이름',
            email: 'old@test.com'
        };

        const updatedUser = {
            id: 1,
            name: '변경 이름',
            email: 'new@test.com'
        };

        mockRepository.findUserById.mockResolvedValue(existingUser);

        mockRepository.findByEmail.mockResolvedValue(null);

        mockRepository.updateUser.mockResolvedValue(updatedUser);

        const result = await userService.updateUser(1, {
            name: ' 변경 이름 ',
            email: ' NEW@TEST.COM '
        });

        expect(result).toEqual(updatedUser);

        expect(mockRepository.updateUser)
            .toHaveBeenCalledWith(
                1,
                '변경 이름',
                'new@test.com'
            );

    });


    test('회원 수정 시 존재하지 않는 회원이면 오류가 발생한다', async () => {

        mockRepository.findUserById.mockResolvedValue(null);

        await expect(
            userService.updateUser(999, {
                name: '변경 이름'
            })
        ).rejects.toThrow('회원을 찾을 수 없습니다.');

        expect(mockRepository.updateUser)
            .not.toHaveBeenCalled();

    });


    test('수정할 회원 정보가 없으면 오류가 발생한다', async () => {

        mockRepository.findUserById.mockResolvedValue({
            id: 1,
            name: '홍길동',
            email: 'hong@test.com'
        });

        await expect(
            userService.updateUser(1, {})
        ).rejects.toThrow('수정할 회원 정보가 없습니다.');

        expect(mockRepository.updateUser)
            .not.toHaveBeenCalled();

    });


    test('다른 회원이 사용하는 이메일로 수정할 수 없다', async () => {

        mockRepository.findUserById.mockResolvedValue({
            id: 1,
            name: '홍길동',
            email: 'hong@test.com'
        });

        mockRepository.findByEmail.mockResolvedValue({
            id: 2,
            name: '김개발',
            email: 'kim@test.com'
        });

        await expect(
            userService.updateUser(1, {
                email: 'kim@test.com'
            })
        ).rejects.toThrow('이미 등록된 이메일입니다.');

        expect(mockRepository.updateUser)
            .not.toHaveBeenCalled();

    });


    // --------------------------------
    // 회원 삭제
    // --------------------------------

    test('정상적인 회원을 삭제한다', async () => {

        mockRepository.findUserById.mockResolvedValue({
            id: 1,
            name: '홍길동',
            email: 'hong@test.com'
        });

        mockRepository.deleteUser.mockResolvedValue(true);

        const result = await userService.deleteUser(1);

        expect(result).toBe(true);

        expect(mockRepository.deleteUser)
            .toHaveBeenCalledWith(1);

    });


    test('존재하지 않는 회원은 삭제할 수 없다', async () => {

        mockRepository.findUserById.mockResolvedValue(null);

        await expect(
            userService.deleteUser(999)
        ).rejects.toThrow('회원을 찾을 수 없습니다.');

        expect(mockRepository.deleteUser)
            .not.toHaveBeenCalled();

    });


    // --------------------------------
    // 로그인 사용자 정보 조회
    // --------------------------------

    test('로그인한 사용자의 공개 정보를 조회한다', async () => {

        const mockUser = {
            id: 1,
            name: '홍길동',
            email: 'hong@test.com',
            role: 'user'
        };

        mockRepository.findPublicById.mockResolvedValue(mockUser);

        const result = await getProfileById(1);

        expect(result).toEqual(mockUser);

        expect(mockRepository.findPublicById)
            .toHaveBeenCalledWith(1);

    });


    test('로그인한 사용자의 정보가 없으면 오류가 발생한다', async () => {

        mockRepository.findPublicById.mockResolvedValue(null);

        await expect(
            getProfileById(999)
        ).rejects.toThrow('사용자를 찾을 수 없습니다.');

    });

});