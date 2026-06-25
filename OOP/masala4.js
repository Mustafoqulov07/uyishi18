function Aholi(ism, yosh) {
    this.ism = ism,
    this.yosh = yosh

    this.getinfo = function(){
        return `name: ${this.ism}, age: ${this.yosh}`
    }
};

const user1 = new Aholi('Jahongir', 18) 
const user2 = new Aholi('Asliddin', 19) 
const user3 = new Aholi('Xondamir', 19) 

console.log(user1.getinfo())
console.log(user2.getinfo())
console.log(user3.getinfo())

