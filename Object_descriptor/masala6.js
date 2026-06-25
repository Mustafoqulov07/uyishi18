const obj = {
    ism: 'Jahongir',
    age: 18
}

Object.defineProperty(obj, 'ism',{
    writable: true,
    enumerable: true,
    configurable: false
})

delete(obj.ism);

console.log(obj)