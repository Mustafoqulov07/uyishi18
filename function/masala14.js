function rec(num) {
    let recnum = 0;

    while (num > 0) {
        let n = num % 10;
        recnum = recnum * 10 + n;
        num = Math.floor(num / 10);
    }

    return recnum
}

console.log(rec(123))