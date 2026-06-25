function birlash(obj1, obj2) {
    return {...obj1, ...obj2}
}

console.log(birlash({a: 1, b: 2}, {c: 3, d: 4}));