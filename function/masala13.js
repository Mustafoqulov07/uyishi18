function countStr(mant) {
    return mant.trim().split(' ').filter(matn => matn !== '').length;    
}

console.log(countStr('men dasturchi bolaman'))