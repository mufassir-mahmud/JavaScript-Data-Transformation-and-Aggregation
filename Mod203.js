// Sort
const numbers = [40, 100, 1, 5, 25, 10];
const fruits = ["Banana", "apple", "Cherry", "date"];

console.log(numbers.sort((a,b) => a-b))
console.log(fruits.sort((a,b) => a.localeCompare(b)))
// Nested array flat
const arr = [1, 2, 3, [4, 5, [6, 7, [8, 9, [10, 11]]]]];
const flatArray = arr.flat(Infinity);
console.log(flatArray);

const tagsFromPosts = [
  ["javascript", "react", "css"],
  ["node", "express"],
  ["css", "html", "react"],
];

const filterTag = [...new Set(tagsFromPosts.flat())];
console.log(filterTag)