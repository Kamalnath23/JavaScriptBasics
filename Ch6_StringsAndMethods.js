let day ="Monday";
console.log("Day:", day);
console.log("Type of day variable:", typeof day);
console.log("Character at index 0:", day[0]);

console.log("Length of day:", day.length);
console.log("Character at index 2:", day.charAt(2));
let subDay = day.substring(0, 3);
console.log("Substring (0 to 3):", subDay);
console.log("Uppercase:", day.toUpperCase());
console.log("Lowercase:", day.toLowerCase());

let SplitDay = day.split("n");
console.log("SplitDay:", SplitDay);
console.log("SplitDay[0]:", SplitDay[0]);
console.log("SplitDay[0].length:", SplitDay[0].length);
console.log("SplitDay[1]:", SplitDay[1]);
console.log("SplitDay[1].trim:", SplitDay[1].trim());
console.log("SplitDay[1].length:", SplitDay[1].length);
console.log("SplitDay[1].length:", SplitDay[1].trim().length);
console.log("Split by 'a':", day.split("a"));

//Parse Int using date
let dateStr = "2024-06-15";
let dateParts = dateStr.split("-");
let year = parseInt(dateParts[0]);
let month = parseInt(dateParts[1]);
let dayOfMonth = parseInt(dateParts[2]);
console.log("Year:", year, "Month:", month, "Day:", dayOfMonth);

//Difference between two dates
let date1 = new Date("2024-06-15");
let date2 = new Date("2023-06-15");
let diffTime = Math.abs(date1 - date2);
let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
console.log("Difference in days between", date1.toDateString(), "and", date2.toDateString(), "is", diffDays, "days");

// difference between 2 numbers
let num1 = 10;
let num2 = 4;
let diffNum = Math.abs(num1 - num2);
console.log("Difference between", num1, "and", num2, "is", diffNum);

//Trim method
let paddedStr = "   Hello World!   ";
console.log("Original string with padding:", `"${paddedStr}"`);
console.log("Trimmed string:", `"${paddedStr.trim()}"`);    

//concat method
let str1 = "Hello";
let str2 = "World";
let concatenatedStr = str1.concat(" ", str2, "!");
console.log("Concatenated string using concat():", concatenatedStr);
let concatenatedStr2 = str1 + " " + str2 + "!";
console.log("Concatenated string using + operator:", concatenatedStr2);