class Foydalanuvchi {
    constructor (name, age) {
        this.name = name
        this.age = age
    }

    toString(){
        return `Ism: ${this.name}, Yosh: ${this.age}`
    }
}

const a = new Foydalanuvchi('Ali', 18);
console.log(a.toString());

