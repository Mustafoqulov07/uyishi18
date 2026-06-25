function maxArr(arr) {
    let maxs = 0;
    
    for (let i of arr ) {
        if (i > maxs) {
            maxs = i;
        }
    }
    return maxs;
}

console.log(maxArr([3, 9, 1, 7]))