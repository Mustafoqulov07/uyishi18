function chaksiz(...rest) {
    return rest.reduce((acc, iteam) => acc + iteam, 0);
}

console.log(chaksiz(1,2,3,4,5,6,7,1,12,3));