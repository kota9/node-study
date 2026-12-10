import AppError from "../errors/app-error.js";

const authorize = (...allowdRoles) => {

    return (req, res, next) => {

        // 인증 여부 확인
        if (!req.user) {
            return next(
                new AppError("인증이 필요합니다.", 401)
            );
        }

        // 권한 확인
        if (!allowdRoles.includes(req.user.role)) {
            return next(
                new AppError("접근 권한이 없습니다.", 403)
            );
        }

        next();
    };
};

export default authorize;
