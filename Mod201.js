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
const courses = [
    ["Programming Hero", "Level1"],
    ["Next Level", "Level2"],
]
const map = new Map(courses);
console.log(map.entries())
// map.set(course1 ,{courseId: 'level1'});
// map.set(course2 ,{courseId: 'level2'});
// // console.log(map.size)
// map.forEach((value,key) => console.log("key", key, "value", value))

// console.log([...map.keys()])
// console.log([...map.values()])

// for(let key of map.keys()){
//     console.log(key)
// }