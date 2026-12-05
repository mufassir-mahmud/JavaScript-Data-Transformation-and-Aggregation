const numbers = [1,2,3,5,7,9]

const hasEven = numbers.some((n) => n%2===0);
console.log(hasEven)


const currentUserRoles = ["user", "editor"];

const featureAccessRoles = ["admin", "manager"];

const canAccess = currentUserRoles.some((role) => featureAccessRoles.includes(role));
console.log(canAccess);

const arr = Array.from([1,2,3], (value,i)=> value * value);
console.log(arr)


// const range = (start,stop,step) => Array.from({length: Math.ceil((stop-start)/ step)}, (_,i) => start + i * step);
// console.log(range) ;

const range = (start, stop, step) => Array.from({length: Math.ceil((stop-start)/step)}, (_,i) => start + i * step)

console.log(range(1,11,1))