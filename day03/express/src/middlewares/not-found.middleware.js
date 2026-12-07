import AppError from "../errors/app-error.js";

const notFoundHandler = (req, res, next) => {

    next(
        new AppError(
            `요청하신 API를 찾을 수 없습니다: ${req.method} ${req.originalUrl}`,
            404
        )
    );
}

export default notFoundHandler;