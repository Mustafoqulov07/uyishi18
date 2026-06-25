const asl = { ism: "Ali", yosh: 20 };

const nusxa = {...asl};

nusxa.ism = 'Eshmat';

console.log(asl.ism)
console.log(nusxa.ism)