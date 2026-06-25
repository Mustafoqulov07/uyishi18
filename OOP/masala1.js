function Mashina (brand, year) {
    this.brand = brand;
    this.year = year;

    this.getInfo = function(){
        return `${this.brand} - ${this.year}`;
    }
}

const m = new Mashina('Bmw', 2000);

console.log(m.getInfo());