function addObj(obj,email) {
    obj['email'] = email;

    return obj
}

const obj = {
    name: 'Jahongir',
    age: 18
}

console.log(addObj(obj,'jahongir@gmail.com'))

