function keyValue(obj) {
    return Object.entries(obj).forEach(([key, value]) => {
        console.log(`${key}: ${value}`);
    })
}

keyValue({a: 1, b: 'x', c: 3});