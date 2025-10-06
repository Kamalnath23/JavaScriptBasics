console.log("Loop and Conditions");
console.log("-------------------");
console.log("If-Else and Loops");
const flag = true;
if (flag) {
    console.log("Flag is true");
} else {
    console.log("Flag is false");
}

console.log("While Loop");
let i=0;
while (i<=5) {
    console.log(i);
    i++;
    //break;
}

console.log("Do-While Loop");
let k=0;
do {
    console.log(k);
    k++;
} while (k<0);


console.log("For Loop");

for (let j=10; j<15; j++) {
    console.log(j);
}

//From 1 to 100, give common multiples of 2 and 5
for (let n=1; n<=100; n++) {
    if (n%2===0 && n%5===0) {
        console.log(n);
    }
}

//for of loop
let arr = [10, 20, 30, 40, 50];
for (let val of arr) {
    console.log(val);
}

//for in loop
let person = {
    name: "John",  
    age: 30,
    city: "New York"
};
for (let key in person) {
    console.log(key + ": " + person[key]);
}

