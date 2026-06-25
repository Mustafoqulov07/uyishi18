// const con = (arr1, arr2) => [...arr1,...arr2].sort((a,  b) => a - b);

// console.log(con([1,3], [2, 4]))


// ============================


function con (arr1, arr2) {
    let natija = arr1.concat(arr2);
    
    for (let i = 0; i < natija.length; i++) {
        for (let x = 0; x < natija.length; x++) {
            if (natija[x] > natija[x + 1]) {
                let num = natija[x];
                natija[x] = natija[x + 1];
                natija[x + 1] = num;
            }
        }
    }
    
    return natija;
}

console.log(con([1,3], [2,4]))

