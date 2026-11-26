function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Alex"
            });
        }, 1000);
    });
}

function getOrders() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                orderId: 123,
                userId: 1,
                product: "Laptop"
            });
        }, 1000);
    });
}

async function main() {
    try {
        const [user, orders] = await Promise.all([getUser(), getOrders()]);
        console.log("회원 정보:", user);
        console.log("주문 정보:", orders);
    } catch (error) {
        console.error(error.message);
    }
}

main();
