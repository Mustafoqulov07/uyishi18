function search(obj, value) {
    return Object.keys(obj).find(key => obj[key] === value) ?? null
}

console.log(search({a:1, b:2, c:3}, 3))