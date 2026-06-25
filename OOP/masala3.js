const doira = {
    radius: 5,
    yuza () {
        let a = Math.PI * this.radius ** 2
        return a.toFixed(2);
    }
}

console.log(doira.yuza());