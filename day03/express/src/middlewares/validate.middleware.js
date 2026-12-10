import { validationResult } from "express-validator";

const validate = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({
            success: false,
            message: "요청 데이터가 올바르지 않습니다.",
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });

    }

    next();
};

export default validate;
