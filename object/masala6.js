const obj = {
    ism: "Jahongir",
    age: 18
}

function xos(obj, key) {
    return key in obj
}

console.log(xos(obj, 'age'));