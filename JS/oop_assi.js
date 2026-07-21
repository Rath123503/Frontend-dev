class Car {
    constructor(brand, year){
        this.brand = brand;
        this.year = year;
    }

    getInfo(){
        return `${this.brand} (${this.year})`
    }
}

const myCar = new Car("Toyota", 2020);
console.log(myCar.getInfo());

// Practice 2
class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person{
    constructor(name, age, grade){
        super(name, age);
        this.grade = grade;
    }
    introduce(){
        console.log(`Hi,I'm ${this.name}, ${this.age} years old, and I'm in grade ${this.grade}.`);
    }
}

const student = new Student("Alice", 20, "A");
student.introduce();