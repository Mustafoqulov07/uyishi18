function yigindi(arr,call) {
    let natija = [];

    for (let i of arr) {
        natija.push(call(i))
    }
    return natija
}

let arr = [1,2,3,4,5,6,7,8]

console.log(yigindi(arr, n => n += n));