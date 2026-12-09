//slice
let course = "playwright"

// let outputSlice = course.slice(2,5)
// console.log(outputSlice); 
// let outputSlice1 = course.slice(4,-2)
// console.log(outputSlice1); 
// let outputSlice2 = course.slice(5,2)
// console.log(outputSlice2); 

//substring()
console.log(course.substring(2,5));

console.log(course.substring(5,2)) //it will swap the values and return the same output as substring(2,5)
console.log(course.substring(-2,5));// it will treat -2 as 0 and return the same output as substring(0,5)