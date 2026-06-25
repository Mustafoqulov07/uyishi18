function bolis(a, b) {
    try {
        if (b === 0)throw new Error ('Nolga bolish mumkun emas');
        return a / b;

    } catch (err) {
        console.log(err.message);
    }
}

console.log(bolis(4, 2));