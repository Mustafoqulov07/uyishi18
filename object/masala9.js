function teskari(obj) {
    let natija = {};

    for (let [key, value] of Object.entries(obj)) {
        natija[value] = key;
    }

    return natija;
}

console.log(teskari({a: 1, b: 2}))