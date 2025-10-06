//Basic class + constructor + method
class Person {
  constructor(name, age) {
    this.name = name; // public field
    this.age = age;
  }

  greet() {
    return `Hi, I'm ${this.name}`;
  }
}

const p = new Person('Asha', 28);
console.log(p.greet()); // Hi, I'm Asha


//Static method and property
class MathUtil {
  static pi = 3.14159;
    static circleArea(r) {  
    return MathUtil.pi * r * r;
  }
}

console.log(MathUtil.circleArea(7)); // uses static method

//Inheritance and super
class Animal {
  constructor(name) { 
    this.name = name; 
 }
    speak() { 
        return `${this.name} makes a sound`;
    }
}

class Dog extends Animal {
  speak() { 
    return `${this.name} barks`; 
}
}

console.log(new Dog('Rex').speak()); // Rex barks

//Getters / setters
class Rectangle {
  constructor(w, h) { 
    this.w = w; 
    this.h = h; 
  }
    get area() {
        return this.w * this.h;
    }
    set size({w, h}) { 
        this.w = w; 
        this.h = h; 
    }
}

const r = new Rectangle(4, 5);
r.size = {w: 12, h: 15};
console.log(r.area); // 20
r.size = {w: 6, h: 7};
console.log(r.area); // 42

// Private fields / methods (modern)
class Counter {
  #count = 0;     // private field
    increment() { 
        this.#count++; 
    }
    value() { 
        return this.#count; 
    }
    #secret() { return 'hidden'; } // private method
}
const c = new Counter();
c.increment();
c.increment();
console.log(c.value()); // 2
//console.log(c.#count); // Error: Private field '#count' must be declared in an enclosing class
//console.log(c.#secret()); // Error: Private field '#secret' must be declared in an enclosing class

//Iterable class using Symbol.iterator
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
    *[Symbol.iterator]() {
        for (let i = this.start; i <= this.end; i++) yield i;
    }
}

for (const n of new Range(1, 3)) 
    console.log(n);

//Mixins using functions
const CanEat = Base => class extends Base {
  eat() { 
    return `${this.name} eats`; 
}
};
class Creature { 
    constructor(name) { 
        this.name = name; 
    } 
}

class Human extends CanEat(Creature) {
    
}
console.log(new Human('Lina').eat());

// Extending built-in classes
class MyList extends Array {
  first() { return this[0]; }
}
const L = new MyList(1,2,3);
console.log(L.first()); // 1

