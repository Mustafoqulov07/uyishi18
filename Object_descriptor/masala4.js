const obj = {
    ism: 'Jahongir',
}

Object.defineProperty(obj, 'age', {
    value: 18,
    writable: true,
    enumerable: false,
    configurable: true
})

console.log(Object.keys(obj));
console.log(obj.age);