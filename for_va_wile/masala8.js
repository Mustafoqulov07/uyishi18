function yulduz(num) {
    for (let i = 1; i <= num; i++) {
        let qator = ''
        for (let x = 0; x < i; x++) {
            qator += '*'
        }
        console.log(qator);
    }
}

yulduz(3);