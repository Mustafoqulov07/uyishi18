// function toMax(arr) {
//     return [...new Set(arr)].sort((a, b) => a - b).at(-2);
// }

// console.log(toMax([10, 5, 8, 10]))


//===================================

function ikki(arr) {
    let bir = -Infinity;
    let ikki = -Infinity;
    
    for (let i of arr) {
        if (i > bir) {
            ikki = bir;
            bir = i;
        } else if (i > ikki && i < bir) {
            ikki = i
        }
    }
    
    return ikki;
}

console.log(ikki([10,5,8,10]))