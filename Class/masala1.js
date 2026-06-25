class Talaba {
    constructor (name, age) {
        this.name = name,
        this.age = age
    }

    getInfo() {
        return `ismi: ${this.name}, age: ${this.age}`
    }
} 

const u1 = new Talaba('Jahongir', 18);

console.log(u1.getInfo())