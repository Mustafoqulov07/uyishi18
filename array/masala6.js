function leng(arr) {
    let count = 0;
    for (let i of arr) {
        count++;
    }
    return count;
}

console.log(leng([1, 2, 3, 4]))