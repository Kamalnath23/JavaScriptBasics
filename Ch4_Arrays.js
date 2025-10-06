let marks = Array(5); // Creates an array of length 5
console.log("Initial marks array:", marks);
marks[0] = 85;
marks[1] = 90;
marks[2] = 78;
marks[3] = 88;
marks[4] = 92;
console.log("Marks at index 2:", marks[2] );
console.log("Length of marks array:", marks.length);
console.log("Marks after assignment:", marks);
marks.push(95); // Adds 95 at the end
console.log("Marks after push:", marks);
marks.pop(); // Removes the last element
console.log("Marks after pop:", marks);
marks.shift(); // Removes the first element
console.log("Marks after shift:", marks);
marks.unshift(80); // Adds 80 at the beginning
console.log("Marks after unshift:", marks);
//marks.splice(2, 1);
marks.splice(2, 1, 79); // At index 2, remove 1 element and add 79
console.log("Marks after splice:", marks);
marks.splice(3, 0, 89);
console.log("Marks after splice addition:", marks);
marks.sort();
console.log("Marks after sort:", marks);
marks.reverse();
console.log("Marks after reverse:", marks);
console.log("Index of 88:", marks.indexOf(88));
//Include method
console.log("Includes 90:", marks.includes(90));
console.log("Includes 100:", marks.includes(100));


console.log("Iterating over marks array:");
for (let i = 0; i < marks.length; i++) {
    console.log("Mark at index", i, "is", marks[i]);
}

//using for of loop
console.log("Using for...of loop:");

for (let mark of marks) {
    console.log("Mark:", mark);
}

//Add all marks
let total = 0;
for (let mark of marks) {
    total += mark;
}
console.log("Total marks:", total);
console.log("Average marks:", total / marks.length);

//reduce filter map - new conceppts
let sum = marks.reduce((acc, val) => acc + val, 0);
console.log("Sum using reduce:", sum);

//Filter method
let highMarks = marks.filter(mark => mark >= 85);
console.log("High marks (>=85):", highMarks);
console.log("Original marks array remains unchanged:", marks);

//Filter methods even numbers
let evenMarks = marks.filter(mark => mark % 2 === 0);
console.log("Even marks:", evenMarks);

var scores = [12,13,14,15];
// create new array with even numbers of scores and then muliply each value by 3
for (let score of scores) {
    if (score % 2 === 0) {
        console.log("Even score multiplied by 3:", score * 3);
    }
}
console.log("Using filter and map:");
let processedScores = scores.filter(score => score % 2 === 0).map(score => score * 3);;
console.log("Processed scores (even numbers multiplied by 3):", processedScores);

let sumValue = scores.reduce((acc, val) => acc + val, 0);
console.log("Sum of scores using reduce:", sumValue);

let sumValu2 =  scores.filter(score => score % 2 === 0).map(score => score * 3).reduce((acc, val) => acc + val, 0);
console.log("Sum of processed scores using filter, map and reduce:", sumValu2);

let fruits = Array("Watermelon", "Jack", "Fig", "Guava", "Dragon","Orange", "Lemon","Apple", "Banana", "Cherry", "Dates", "Papaya", "Mango", "pineapple");
console.log("Fruits array:", fruits);
//sort
fruits.sort();
console.log("Sorted fruits array:", fruits);
//reverse
fruits.reverse();
console.log("Reversed fruits array:", fruits);

let n= Array(5);
new Array(20,30,40,13,14);
//Bubble sort
console.log("Bubble sort on array [20,30,40,13,14]:");
console.log("Bubble sort", n.sort((a,b) => {a-b}));
//code for bubble sort
function bubbleSort(arr) {
    let len = arr.length;
    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

let arrayToSort = [20, 30, 40, 13, 14];
console.log("Array before bubble sort:", arrayToSort);
let sortedArray = bubbleSort(arrayToSort);
console.log("Array after bubble sort:", sortedArray);
