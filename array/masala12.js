function manMus(arr) {
    natija = {musbat: [], manfiy: []}
    
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            natija.musbat.push(arr[i]);
        } else {
            natija.manfiy.push(arr[i]);
        }
    }
    
    return natija
}

console.log(manMus([1, -2, 3, -9]))