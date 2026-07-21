// speak()

class Animal {
    speak() {
        //be method - to be overridden
        
    }
}

class Cat extends Animal {
    speak(){
        return "Meow!";
    }
}

class Cow extends Animal {
    speak(){
        return "Moo!";
    }
}

class Dog extends Animal {
    speak(){
        return "Woof!";
    }
}

const cat = new Cat();
const cow = new Cow();
const dog = new Dog();

console.log(cat.speak());
console.log(cow.speak());
console.log(dog.speak());
