function sonR(num) {
    let yigidi = 0;

    while (num > 0) {
        let n = num % 10;
        yigidi += n;
        num = Math.floor(num / 10);
    }

    return yigidi
}

console.log(sonR(1234))