//Class definition
class House {
    constructor(color){
        this.color = color;
    }
    describe(){
        console.log(`This house is ${this.color}`);
    }
}

// Create objects
const house1 = new House('blue');
const house2 = new House('red');

//Call the method
house1.describe();
house2.describe();

// class and Instances
class User{
    constructor(name){
        this.name = name;
    }
    sayHi(){
        console.log(this.name);
    }
}

// Usage:
let user = new User("Rath");
user.sayHi();

// Constructors
class Person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

const alice = new Person("Alice", 30);
console.log(alice.name);
console.log(alice.age);


// Instance Method
class Person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    greet(){
        console.log(`Hello, my name is ${this.name}.`);
    }
}

const bob = new Person ("Bob", 25);
bob.greet();



