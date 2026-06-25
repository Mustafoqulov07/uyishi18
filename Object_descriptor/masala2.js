const obj = {
    guruh: 'N29'
}

Object.defineProperty(obj, 'nom', {
    value: 'Ali',
    enumerable: true,
    writable: true,
    configurable: true
});

console.log(obj);