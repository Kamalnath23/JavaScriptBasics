//Manipulate an array of strings (add, remove, sort)
//Create an array named studentNames with the names of your students.
//Add a new student name to the beginning of the array.
//Remove the last student name from the array.
//Alphabetize the student names within the array.

let studentNames = ['John', 'Alice', 'Bob', 'Diana', 'Charlie'];
console.log("Original student names:", studentNames);
studentNames.unshift('Eve'); // Add Eve at the beginning
console.log("After adding Eve at the beginning:", studentNames);
studentNames.pop(); // Remove the last student
console.log("After removing the last student:", studentNames);
studentNames.sort(); // Sort alphabetically
console.log("After sorting alphabetically:", studentNames);

