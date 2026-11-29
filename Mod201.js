// const obj ={
//     nextLevel: {courseId: "level2"},
//     "Programming Hero":  {courseId: "level1"}
// }
// console.log(obj["Programming Hero"])

const course1 = {name : "Programming Hero"}
const course2 = {name: "Next Level"}
const obj = {}
obj[course1] = {courseId: 'level1'}
obj[course2] = {courseId: 'level2'}
// console.log(obj['[object Object]'])

const map = new Map();
map.set(course1 ,{courseId: 'level1'});
map.set(course2 ,{courseId: 'level2'});
console.log(map)