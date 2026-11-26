# node-study

Node.js 기초 문법과 Express를 연습하는 프로젝트입니다.

## 프로젝트 구성

```text
day02/
├── async/       # 콜백, Promise, async/await, 이벤트 루프 예제
├── basic/       # 객체, 함수, 클로저 예제
└── express/     # Express 기본 예제와 회원 CRUD API
```

## 실행 방법

Node.js와 npm이 설치되어 있어야 합니다.

### 기초 및 비동기 예제

프로젝트 루트에서 파일을 실행합니다.

```powershell
node .\day02\basic\basic.js
node .\day02\async\callback.js
node .\day02\async\promise.js
node .\day02\async\async-await.js
node .\day02\async\event-loop.js
```

### Express 서버

```powershell
cd .\day02\express
npm install
node .\server.js
```

서버는 `http://localhost:3000`에서 실행됩니다. 서버를 종료하면 메모리에 저장된 회원 데이터는 초기화됩니다.

## 회원 API

기본 주소: `http://localhost:3000/api/users`

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `GET` | `/api/users` | 전체 회원 조회 |
| `GET` | `/api/users?name=Alex` | 이름 부분 검색 (대소문자 구분 없음) |
| `GET` | `/api/users/:id` | 회원 단건 조회 |
| `POST` | `/api/users` | 회원 등록 |
| `PUT` | `/api/users/:id` | 회원 이름 수정 |
| `DELETE` | `/api/users/:id` | 회원 삭제 |

회원 등록 및 수정 요청은 JSON 형식으로 이름을 전달합니다.

```json
{
  "name": "Taylor"
}
```

회원 이름이 비어 있거나 이미 존재하는 이름이면 요청이 거부됩니다. 회원 데이터는 서버 프로세스의 메모리에만 저장되며 데이터베이스에는 보관되지 않습니다.
