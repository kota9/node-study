export default {
    // Node.js 환경에서 테스트 실행
    testEnvironment: 'node',

    // 테스트 파일 검색 경로
    testMatch: [
        '**/tests/**/*.test.js'
    ],

    // Babel 등의 변환 과정 없이 ESM으로 실행
    transform: {},

    // 각 테스트 실행 전 Mock 호출 기록 초기화
    clearMocks: true
};
