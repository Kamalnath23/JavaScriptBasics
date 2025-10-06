// Java Script Classes
// Classes are templates for creating objects
// Classes encapsulate data with code to work on that data
// Classes in JavaScript are built on prototypes but also have some syntax and semantics that are not shared with ES5 class-like semantics
//Classes are derived from ES6 (ECMAScript 2015)

//Class declaration
class Person {
    //constructor method - called when an instance of the class is created
    constructor(name, age) {
        this.name = name; // instance variable
        this.age = age;   // instance variable
    }
    //method
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
    //method
    haveBirthday() {
        //this.age += 1; 
        // //need to parse age to int if passed as string
        this.age = parseInt(this.age)+1;
        console.log(`Happy Birthday ${this.name}! You are now ${this.age} years old.`);
    }
    //static method - called on the class itself, not on instances
    static species() {
        return "Homo sapiens";
    }

}

let Kamal = new Person("Kamal","26");
Kamal.greet();
Kamal.haveBirthday();
//Kamal.species(); // not working
console.log(Person.species());
// console.log(Kamal.species());

//Suggest

