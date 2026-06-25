const obj = {
    ism: 'Jahongir',
    age: 18
}

Object.defineProperty(obj, 'age' ,{
    writable: false,
    enumerable: true,
    configurable: true
})

obj.age = 19;

console.log(obj);