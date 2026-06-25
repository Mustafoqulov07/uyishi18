const talaba = {
    ism: 'Ali',
    yosh: 19
}

let a = JSON.stringify(talaba);
let b = JSON.parse(a);

console.log(a);

console.log(b.ism)
console.log(b.yosh)