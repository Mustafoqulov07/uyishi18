function guruhLa(arr) {
    let natija = {};
    
    for (let i of arr) {
        let h = i[0];
        
        if (!natija[h]) {
            natija[h] = [];
        }
        natija[h].push(i);
    }
    return natija;
}

console.log(guruhLa(['olma','olcha','anor','behi']))