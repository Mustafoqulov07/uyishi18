function ortaA(arr) {
    let len = arr.length;
    
    let result = arr.reduce((acc, iteam) => acc + iteam, 0)
    
    return result / len;
}

console.log(ortaA([4, 8, 12]));