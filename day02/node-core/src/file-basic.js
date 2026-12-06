import {
    mkdir,
    writeFile,
    appendFile,
    readFile
} from 'node:fs/promises';

import path from 'node:path';

async function fileExample() {
    try {
        // 데이터 디렉터리 생성
        const dataDir = path.join(process.cwd(), 'data');

        await mkdir(dataDir, { recursive: true });

        // 파일 경로 설정
        const filePath = path.join(dataDir, 'memo.txt');

        // 파일 생성 및 내용 작성
        await writeFile(filePath,
            '첫 번째 줄입니다.\n',
            'utf-8'
        );

        // 기존 파일에 내용 추가
        await appendFile(filePath,
            '두 번째 줄입니다.\n',
            'utf-8'
        );

        // 파일 내용 읽기
        const content = await readFile(filePath, 'utf-8');
        
        console.log('파일 내용:');
        console.log(content);
    } catch (err) {
        console.error('파일 처리 중 오류 발생:', err);
    }
}

fileExample();
