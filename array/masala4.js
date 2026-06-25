function revers(arr) {
    let result = []
    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }
    return result
}

console.log(revers([1, 2, 3]))