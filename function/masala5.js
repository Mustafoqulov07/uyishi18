function taqos(a, b, c) {
    return a > b && a > c ? a : b > c ? b : c
}

console.log(taqos(4,7,12))