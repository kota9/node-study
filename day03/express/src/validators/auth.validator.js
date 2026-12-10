import { body } from "express-validator";

// 회원가입 검증
export const registerRules = [

    body("name")
        .isString()
        .withMessage("이름은 문자열이어야 합니다.")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("이름을 입력해 주세요.")
        .bail()
        .isLength({ max: 100 })
        .withMessage("이름은 100자 이하여야 합니다."),

    body("email")
        .isString()
        .withMessage("이메일은 문자열이어야 합니다.")
        .bail()
        .trim()
        .isEmail()
        .withMessage("올바른 이메일 형식이 아닙니다."),

    body("password")
        .isString()
        .withMessage("비밀번호는 문자열이어야 합니다.")
        .bail()
        .isLength({ min: 8 })
        .withMessage("비밀번호는 8자 이상이어야 합니다.")
        .bail()
        .custom(value =>
            Buffer.byteLength(value, "utf8") <= 72
        )
        .withMessage("비밀번호는 72바이트 이하여야 합니다.")

];

// 로그인 검증
export const loginRules = [
    body("email")
        .isString()
        .withMessage("이메일은 문자열이어야 합니다.")
        .bail()
        .trim()
        .isEmail()
        .withMessage("올바른 이메일 형식이 아닙니다."),

    body("password")
        .isString()
        .withMessage("비밀번호는 문자열이어야 합니다.")
        .bail()
        .notEmpty()
        .withMessage("비밀번호를 입력해 주세요.")
        .bail()
        .custom(value =>
            Buffer.byteLength(value, "utf8") <= 72
        )
        .withMessage("비밀번호는 72바이트 이하여야 합니다.")
        
];
