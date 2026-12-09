//Escape sequences
// let testEsc='it\'s a \n regression \t testing'
// /* \' to add single quote inside a string  
// \n to add new line in a string
// \t to add tab space in a string */
// console.log(testEsc)

//concatenation
let testCase='Create a new lead'
let testCaseId=123
//using + operator
let result=testCase + " - " + testCaseId
console.log(result)
//template literals ${} (backticks) - allows to embed expressions inside a string
console.log(`${testCase} - ${testCaseId}`)
