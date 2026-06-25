function maxNom(obj) {
    let maxN = null;
    let maxS = -Infinity;

    for (let [key, value] of Object.entries(obj)) {
        if (value > maxS) {
            maxS = value;
            maxN = key
        }
    }

    return maxN
}

const obj = {
    olama: 5000,
    anor: 40000,
    ananas: 50000
}

console.log(maxNom(obj))