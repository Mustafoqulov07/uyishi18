function filetrObj(obj) {
    return Object.fromEntries(
        Object.entries(obj).filter(([key, value]) => typeof value === 'number')
    )
}

console.log(filetrObj({a:1, b:'x', c: '2'}));