//functions - reusable blocks of code designed to perform a specific task
//function declaration
function add(a, b) {
    return a + b;
}

console.log("Addition of 5 and 3:", add(5, 3));
console.log("Addition of -2 and 8:", add(-2, 8));
console.log("Addition of 0 and 0:", add(0, 0));

function multiply(a, b) {
    return a * b;
}   
console.log("Multiplication of 4 and 6:", multiply(4, 6));
console.log("Multiplication of -3 and 7:", multiply(-3, 7));
console.log("Multiplication of 0 and 5:", multiply(0, 5));

//Anonymous function  
//function without a name, often assigned to a variable
let subtract = function(a, b) {
    return a - b;
};
console.log("Subtraction of 10 and 4:", subtract(10, 4));
console.log("Subtraction of 5 and 9:", subtract(5, 9));
console.log("Subtraction of 7 and 7:", subtract(7, 7));

//Arrow function - concise syntax
let divide = (a, b) => {
    if (b === 0) {
        return "Error: Division by zero";
    }
    return a / b;
};
console.log("Division of 20 by 4:", divide(20, 4));
console.log("Division of 15 by 0:", divide(15, 0));
console.log("Division of -9 by 3:", divide(-9, 3));

//Declaration of var, let and const in functions
function varLetConstDemo() {
    if (true) {
        var x = 10; // function-scoped
        let y = 20; // block-scoped
        const z = 30; // block-scoped and constant
        console.log("Inside block - var x:", x); // 10
        console.log("Inside block - let y:", y); // 20
        console.log("Inside block - const z:", z); // 30
    }      
    console.log("Outside block - var x:", x); // 10
    //console.log("Outside block - let y:", y); // Error: y is not defined
    //console.log("Outside block - const z:", z); // Error: z is not defined
}

varLetConstDemo();
//console.log("Outside function - var x:", x); // Error: x is not defined
//console.log("Outside function - let y:", y); // Error: y is not defined
//console.log("Outside function - const z:", z); // Error: z is not defined     
