const express = require('express');

const app = express();
const PORT = 3000;

// JSON 요청 파싱
app.use(express.json());

// 회원 데이터 (실습용 메모리 저장소)
const users = [
    { id: 1, name: "Alex" },
    { id: 2, name: "Jordan" },
];

// 요청 로그 Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Router 생성
const userRouter = express.Router();

// 전체 회원 조회
userRouter.get("/", (req, res) => {
    const { name } = req.query;
    let result = users;

    if (name !== undefined) {
        if (typeof name !== "string" || name.trim() === "") {
            return res.status(400).json({
                message: "Invalid name",
            });
        }

        const searchName = name.trim().toLowerCase();
        result = users.filter((user) =>
            user.name.toLowerCase().includes(searchName)
        );
    }

    res.status(200).json({
        message: "success",
        data: result,
    });
});

// 회원 단건 조회
userRouter.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid user ID",
        });
    }

    const user = users.find(
        (user) => user.id === id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    res.status(200).json({
        data: user,
    });
});

// 회원 등록
userRouter.post("/", (req, res) => {
    const { name } = req.body || {};

    if (
        typeof name !== "string" ||
        name.trim() === ""
    ) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const normalizedName = name.trim().toLowerCase();
    const duplicate = users.some(
        (user) => user.name.toLowerCase() === normalizedName
    );

    if (duplicate) {
        return res.status(409).json({
            message: "User name already exists",
        });
    }

    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name: name.trim(),
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created",
        data: newUser,
    });
});

// 회원 수정
userRouter.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid user ID",
        });
    }

    const user = users.find((user) => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    const { name } = req.body || {};

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "Name is required",
        });
    }

    const normalizedName = name.trim().toLowerCase();
    const duplicate = users.some(
        (otherUser) =>
            otherUser.id !== id &&
            otherUser.name.toLowerCase() === normalizedName
    );

    if (duplicate) {
        return res.status(409).json({
            message: "User name already exists",
        });
    }

    user.name = name.trim();

    res.status(200).json({
        message: "User updated",
        data: user,
    });
});

// 회원 삭제
userRouter.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid user ID",
        });
    }

    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    const [deletedUser] = users.splice(userIndex, 1);

    res.status(200).json({
        message: "User deleted",
        data: deletedUser,
    });
});

// Router 등록
app.use("/api/users", userRouter);

// 존재하지 않는 URL 처리
app.use((req, res) => {
    res.status(404).json({
        message: "API not Found",
    });
});

// 공통 에러 처리 Middleware
app.use((err, req, res, next) => {
    console.error(err);
    
    res.status(500).json({
        message: "Internal Server Error",
    });
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`Server started: ${PORT}`);
});
