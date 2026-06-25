function tubmi (num) {
    let arr = []
    if (num === 1) return false;
    for (let i = 2; i <= num; i++) {
        let tub = true;
        for (let x = 2; x < i; x++) {
            if (i % x === 0) {
                tub = false;
                break
            }
        }
        if (tub) {
            arr.push(i)
        }
    }
    return arr
}

console.log(tubmi(10));