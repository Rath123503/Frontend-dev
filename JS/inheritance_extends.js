//Parent Class
class Monkey {
    constructor(name){
        this.name = name;
        this.hasTail = true;
    }
    climb(){
        return `${this.name} is climbing!`;
    }
}
//Child classes inherit from Monkey
class Chimpanzee extends Monkey {
    speak() {
        return `${this.name} says: Oo oo aa aa!`;
    }
}


class Baboon extends Monkey {
    speak() {
        return `${this.name} says: Whoop whoop!`;
    }
}

// create monkey instances 
const chimpy = new Chimpanzee("Chimpy");
const baboo = new Baboon("Baboo");

console.log(chimpy.hasTail);
console.log(baboo.hasTail);

console.log(chimpy.climb());
console.log(baboo.climb());

console.log(chimpy.speak());
console.log(baboo.speak());





