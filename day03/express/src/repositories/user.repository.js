import pool from '../config/db.js';

// 사용자 전체 조회
export async function findAllUsers() {
    const [rows] = await pool.execute(`
        SELECT id, name, email, created_at, updated_at
        FROM users
        ORDER BY id DESC
    `);

    return rows;
}

// 사용자 상세 조회
export async function findUserById(id) {
    const [rows] = await pool.execute(`
        SELECT id, name, email, created_at, updated_at
        FROM users
        WHERE id = ?`,
        [id]
    );

    return rows[0] ?? null;
}

// 사용자 등록
export async function createUser(name, email) {
    // Pool에서 개별 연결 획득
    const connection = await pool.getConnection();

    try {
        // 트랜잭션 시작
        await connection.beginTransaction();

        // 1. 사용자 등록
        const [result] = await connection.execute(
            `INSERT INTO users (name, email)
            VALUES (?, ?)`,
            [name, email]
        );

        const userId = result.insertId;

        // 2. 사용자 프로필 등록
        await connection.execute(
            `INSERT INTO user_profiles (user_id, bio)
            VALUES (?, ?)`,
            [userId, null]
        );

        // 모든 작업 성공
        await connection.commit();

        return {
            id: userId,
            name,
            email
        };

    } catch (error) {
        // 오류 발생 시 전체 작업 취소
        await connection.rollback();

        throw error;
    } finally {
        // 연결을 Pool에 반환
        connection.release();
    }
}

// 사용자 수정
export async function updateUser(id, name, email) {
    await pool.execute(
        `UPDATE users
        SET name = ?, email = ?
        WHERE id = ?`,
        [name, email, id]
    );

    return findUserById(id);
}

// 사용자 삭제
export async function deleteUser(id) {
    const [result] = await pool.execute(
        `DELETE FROM users WHERE id = ?`,
        [id]
    );

    return result.affectedRows > 0;
}

// 이메일로 사용자 조회
export const findByEmail = async (email) => {

    const [rows] = await pool.execute(
        `SELECT
            id,
            name,
            email,
            password_hash,
            role
        FROM users
        WHERE email = ?
        LIMIT 1`,
        [email]
    );

    return rows[0] ?? null;
};

// 비밀번호를 포함한 신규 사용자 등록
export const createWithPassword = async ({
    name,
    email,
    passwordHash
}) => {

    const [result] = await pool.execute(
        `INSERT INTO users (
            name,
            email,
            password_hash,
            role
        ) VALUES (?, ?, ?, ?)`,
        [name, email, passwordHash, "user"]
    );

    return {
        id: String(result.insertId),
        name,
        email,
        role: "user"
    };
};

// 비밀번호를 제외한 사용자 정보 조회
export const findPublicById = async (id) => {

    const [rows] = await pool.execute(
        `SELECT
            id,
            name,
            email,
            role,
            created_at,
            updated_at
        FROM users
        WHERE id = ?`,
        [id]
    );

    return rows[0] ?? null;
};
