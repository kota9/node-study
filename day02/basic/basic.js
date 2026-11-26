const user = {
    name: "Alex",
    age: 30,
    skills: ["JavaScript", "Node.js", "Express"]
};

function introduce(user) {
    console.log(`이름: ${user.name}`);
    console.log(`나이: ${user.age}`);

    user.skills.forEach((skill) => {
        console.log(`기술: ${skill}`);
    });
}

introduce(user);

// Clusure 실습
function createCounter() {
    let count = 0;

    return () => {
        count++;
        return count;
    };
}

const counter = createCounter();
const counter2 = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
console.log(counter2()); // 1
console.log(counter2()); // 2
