function yigindi(arr) {
    return arr.reduce((acc, iteam) => acc + iteam, 0);
}

console.log(yigindi([10, 20, 30]))