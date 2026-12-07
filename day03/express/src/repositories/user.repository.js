let users = [
    {
        id: 1,
        name: '홍길동',
        email: 'hong@example.com'
    },
    {
        id: 2,
        name: '김철수',
        email: 'kim@example.com'
    }
];

let nextId = 3;

// 회원 전체 조회
const findAll = async () => {

    return users;
}

// 회원 상세 조회
const findById = async (id) => {

    return users.find(user => user.id === id);
}

// 이메일 중복 확인
const findByEmail = async (email) => {

    return users.find(user => user.email === email);
}

// 회원 등록
const create = async (data) => {

    const user = {
        id: nextId++,
        ...data
    };

    users.push(user);

    return user;
};

// 회원 수정
const update = async (id, data) => {

    const index = users.findIndex(
        user => user.id === id
    );

    if (index === -1) {
        return null;
    }

    users[index] = {
        ...users[index],
        ...data
    };

    return users[index];
};

// 회원 삭제
const remove = async (id) => {

    const index = users.findIndex(
        user => user.id === id
    );

    if (index === -1) {
        return false;
    }

    users.splice(index, 1);

    return true;
};

export default {
    findAll,
    findById,
    findByEmail,
    create,
    update,
    remove
};
