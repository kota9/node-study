import {
    createReadStream,
    createWriteStream
} from 'node:fs';

import {
    mkdir,
    writeFile,
    stat
} from 'node:fs/promises';

import { pipeline } from 'node:stream/promises';

import path from 'node:path';

async function streamExample() {
    try {
        const dataDir = path.join(process.cwd(), 'data');

        await mkdir(dataDir, { recursive: true });

        const sourcePath = path.join(dataDir, 'large-source.txt');

        const targetPath = path.join(dataDir, 'large-copy.txt');

        // Stream 테스트용 파일 생성
        const content = 'Node.js Stream 실습 데이터입니다.\n';

        await writeFile(
            sourcePath,
            content.repeat(200_000),
            'utf-8'
        );

        console.log('원본 파일 생성 완료');

        // 파일 읽기 및 쓰기 스트림 생성
        const readStream = createReadStream(sourcePath, {
            highWaterMark: 64 * 1024 // 64KB
        });

        const writeStream = createWriteStream(targetPath);

        // 스트림 파이프라인을 사용하여 파일 복사
        await pipeline(readStream, writeStream);

        // 복사된 파일 정보 확인
        const fileInfo = await stat(targetPath);

        console.log('파일 복사 완료');

        console.log(
            '파일 크기:',
            (fileInfo.size / 1024 / 1024).toFixed(2),
            'MB'
        );
    } catch (err) {
        console.error('스트림 처리 중 오류 발생:', err);
    }
}

streamExample();