const errorHandler = (err, req, res, next) => {

    // 이미 응답이 시작된 경우 기본 처리기로 전달
    if (res.headersSent) {
        return next(err);
    }

    const statusCode =
        Number.isInteger(err.statusCode)
        ? err.statusCode
        : Number.isInteger(err.status)
            ? err.status
            : 500;

    // 서버 내부 오류는 운영 환경에서 상세 내용 노출 방지
    const message =
        statusCode < 500 ||
        process.env.NODE_ENV !== 'production'
            ? err.message
            : '서버 내부 오류가 발생했습니다.';

    if (statusCode >= 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        error: {
            message
        }
    });
};

export default errorHandler;