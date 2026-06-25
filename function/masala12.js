function a(n) {
    return function(son) {
        return n * son;
    }
}

const a1 = a(2);

console.log(a1(5))