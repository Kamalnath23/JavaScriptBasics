// Java Script Objects
// Objects are used to store multiple values in a single variable
// Objects are collections of properties, and a property is an association between a name (or key) and a value
// Objects can be created using object literals, constructor functions, or the Object.create() method

let person = {
    name: "John",
    lastname: "Specter",
    age: 30,
    isEmployed: true,  
    address: {
        street: "123 Main St",
        city: "New York",
        zip: "10001"
    },
    hobbies: ["reading", "traveling", "swimming"],
    greet: function() {
        console.log("Hello, my name is " + this.name);
    },
    fullName: function() {
        return this.name + " " + this.lastname;
    }
};
//print fullname
console.log("Full Name:", person.fullName());
console.log("Person object:", person);
//call a method
person.greet();

//Accessing object properties  
console.log("Name:", person.name);
console.log("Name using bracket notation:", person["name"]);

console.log("Age:", person.age);
console.log("Is Employed:", person.isEmployed);
console.log("City:", person.address.city);
console.log("First Hobby:", person.hobbies[0]);

//update name
person.name = "Jane";
console.log("Updated Name:", person.name);
//add new property
person.salary = 50000;
console.log("Salary:", person.salary);

console.log('isEmployed' in person); // true
console.log('salary' in person); // true
//delete property
delete person.isEmployed;
console.log("After deleting isEmployed property:", person);

console.log('street' in person.address); // true
console.log('country' in person.address); // false
console.log('salary' in person); // true
console.log('isEmployed' in person); // false

//Iterate over object properties using for...in loop
console.log("Iterating over person object properties:");
for (let key in person) {
    if (person.hasOwnProperty(key)) {
        console.log(key + ":", person[key]);
    }
}

//Get all keys of the object
let keys = Object.keys(person);
console.log("Keys of person object:", keys);