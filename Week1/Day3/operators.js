//Arithmetic operators  +, -, *, /, %
// console.log(12+3)
// console.log(15-5)
// console.log(2*3)
// console.log(10/2)
// console.log(10%3)

//Assignment operators  +=, -=, *=, /=, %=
// a =10
// console.log(a+=5)   
// console.log(a-=5)
// console.log(a*=5)
// console.log(a/=5)
// console.log(a%=5)

//comparision operators  ==, ===
// console.log(2=='2')//loose equality operator checks only value not data type. 
// //type coercion will happen if data type is different. it returns true or false
// console.log(2==true)
// console.log(1==false)
// console.log(1==true)

// console.log(2==='2')//strict equality operator checks value and data type
//type coercion will not happen if data type is different. it returns true or false

// console.log(null===undefined)// object is the data type of null and undefined is undefined. so it returns false

//logical operators  &&, ||, !
// let a=2,b=6
// console.log(a>b && b>a)//false&&true
// console.log(a<b && b>a)//true&&true
// console.log(a>b || b>a)//false||true
// console.log(!a>b)//!false

//unary operators  ++, --, +, - works on single operand
x=5
console.log(++x)//pre increment operator increases the value of x by 1 and then returns the value of x
console.log(x++)//post increment operator returns the value of x and then increases the value of x by 1
console.log(x)
console.log(--x)//pre decrement operator decreases the value of x by 1 and then returns the value of x
console.log(x--)//post decrement operator returns the value of x and then decreases the value of x by 1
console.log(x)  