const obj = {
    a: 20,
    b: 30,
    c: 40
}

let sum = 0;

for (let [key, value] of Object.entries(obj)) {
    sum += value;
}

console.log(sum);