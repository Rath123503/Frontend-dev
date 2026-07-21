// add like static

class Calculator {
    static add(a, b){
        return a + b;
    }
}


//Call static method directly on the class 
console.log(Calculator.add(5,3));

class Person {
    constructor(name){
        this.name = name;
    }
    //Instance method
    greet(){
        return `Hello, my name is ${this.name}`;
    }

    //Static Method
    static info(){
        return "This class creates Person objects";
    }
}

const alice = new Person("Alice");

console.log(alice.greet());
console.log(Person.info());
console.log(Person.info());

// get area 
class Rectangle {
    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    //Getter for the area property
    get area(){
        return this.width * this.height;
    }
}

const rect = new Rectangle(5, 10);
console.log(rect.area); // 50

// setters
class Rectangle {
    constructor(width, height){
        this.width = width;
        this.height = height;
    }
    set width(value){
        if(value <= 0){
            console.log("Width must be positive");
            return;
        }
        this._width = value;
    }

    get width(){
        return this._width;
    }
}

const rect = new Rectangle(5,10);
rect.width = -3;//error width must be positive
console.log(rect.width);// 5 (unchanged)