class Doira {
    constructor (radius) {
        this.radius = radius;
    }

    yuza(){
        let a = Math.PI * this.radius ** 2;
        return a.toFixed(2);
    }
}

const a = new Doira(5);

console.log(a.yuza())