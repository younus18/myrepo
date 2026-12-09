// console.log(x);//var is hoisted but value is not hoisted so it cannot be accessed before initialization.js returns undefined

// var x = 10
// console.log(x)

 //console.log(y);//ReferenceError:Cannot access 'y' before initialization

//  let y = 20 
//  console.log(y);

//Temporal Dead Zone(TDZ) - time period between variable declaration and initialization is called TDZ.
//  In this time period variable cannot be accessed.

//console.log(z);//ReferenceError:Cannot access 'z' before initialization

const z = 30 
console.log(z);
