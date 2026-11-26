function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true; // 회원 조회 성공 여부를 나타내는 변수

            if (success) {
                resolve({
                    id: 1,
                    name: "Alex"
                });
            } else {
                reject(new Error("회원 조회 실패"));
            }
        }, 1000);
    });
}

getUser()
    .then((user) => {
        console.log("회원 정보:", user);
    })
    .catch((error) => {
        console.error(error.message);
    });
    