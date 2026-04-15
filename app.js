// Section 1: Multiple Choice Questions (10 Marks

// 1. What does map() return?
// Ans b) New Array


// 2. What is filter() used for?
// c) Selecting elements based on condition


// 3. What does forEach() return?
// Ans kuc bhi return nhi krta



// 4. Which method returns the first matching element?
// Ans Find()


// 5. Which method returns the index of the first match?
// Ans findindex()

// Section 2: Output Based Questions (20 Marks)

// 1.let arr = [1,2,3,4];
// let result = arr.map(x => x * 2);
// console.log(result);  Ans [2,4,6,8]


// let arr = [5,10,15];
// let result = arr.filter(x => x > 10);
// console.log(result);  Ans [15]

// let arr = [1,2,3];
// let sum = arr.reduce((acc,val)=>acc+val,0);
// console.log(sum);  0 + 1
//                    1 + 2
//                    3 + 3
//                    Ans 6

// Section 3: Coding Questions (40 Marks)

// 1. Use map() to square all numbers in [1,2,3,4,5]

// let numbers = [1, 2, 3, 4, 5];

// let squared = numbers.map(num => num * num);

// console.log(squared);

// 2. Use filter() to get even numbers.

// let numbers = [1, 2, 3, 4, 5];

// let evens = numbers.filter(num => num % 2 === 0);

// console.log(evens);


// 3. Use reduce() to calculate sum

// let numbers = [1, 2, 3, 4, 5];

// let sum = numbers.reduce((acc, num) => acc + num);

// console.log(sum);

// 4. Use find() to get first number greater than 3

// let numbers = [1, 2, 3, 4, 5];

// let result = numbers.find(num => num > 3);

// console.log(result);


// 5. Use findIndex() to get index of number 4.

// let numbers = [1, 2, 3, 4, 5];

// let index = numbers.findIndex(num => num === 4);

// console.log(index);


// 6. Merge [1,2] and [3,4] using concat().

// let arr1 = [1, 2];
// let arr2 = [3, 4];

// let merged = arr1.concat(arr2);

// console.log(merged);

// 7. Join ['Hello','World'] into 'Hello World' using join()

// let words = ['Hello', 'World'];

// let result = words.join(' ');

// console.log(result);


// 8. Sort an array in ascending order using sort().

// let numbers = [5, 2, 8, 1, 4];

// numbers.sort((a, b) => a - b);

// console.log(numbers);

// 9. Reverse an array using reverse().

// let numbers = [1, 2, 3, 4, 5];

// numbers.reverse();

// console.log(numbers);

// Section 4: Real-Life Problem (30 Marks)
// Given:
// let students = [
// {name:'Ali',marks:80},
// {name:'Sara',marks:45},
// {name:'Ahmed',marks:70}
// ];
// 1. Get passing students using filter().
// let passingStudents = students.filter(student => student.marks >= 50);

// console.log(passingStudents);  Ans [
//   { name: 'Ali', marks: 80 },
//   { name: 'Ahmed', marks: 70 }
// ]


// 2. Extract only names using map().
// let names = students.map(student => student.name);

// console.log(names); Ans ['Ali', 'Sara', 'Ahmed']


// 3. Calculate total marks using reduce().
// let totalMarks = students.reduce((sum, student) => sum + student.marks, 0);

// console.log(totalMarks);  Ans 195