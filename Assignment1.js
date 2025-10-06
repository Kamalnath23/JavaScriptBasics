//Calculate basic statistics (total, max, min) using for loop and if else condition logics
//Create an array called expenses that contains at least 5 different expense amounts.
//Calculate the total expenses by summing all the elements of the array.
//Find the highest and lowest individual expenses within the array.

let expenses = new Array(5);
expenses= [24,26,47,41,34];
let totalExpenses = expenses.reduce((acc,val)=> acc+val, 0);
console.log("Total expenses :"+totalExpenses);
//Highest array
expenses.sort();
console.log("Highest array :"+expenses[0]);
//Lowest array
console.log("Lowest array :"+expenses[expenses.length - 1]);