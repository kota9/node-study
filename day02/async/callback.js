function getUser(callback) {
    setTimeout(() => {
        const user = {
            id: 1,
            name: "Alex"
        };

        callback(null, user);
    }, 1000);
}

getUser((error, user) => {
    if (error) {
        console.error(error);
        return;
    }

    console.log("회원 정보:", user);
});
