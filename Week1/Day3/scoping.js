//scope defines where a variable can be accessible in your code

//global scope can be accessed anywhere - var,let and const can be declared globally
//  var a = 10
// function test(){
//  console.log(y);
//  console.log(a);
//  }
//  test()
//  console.log(a);

 //function scope can be accessed only inside the function
// function demo(){    
//     var x = 20 //var is function scoped and can be accessed only inside the function
//     console.log('inside the function ', x );
//      if(true){
//          let z = 50// let is block scoped and can be accessed only inside the block
//          console.log('Accessing z inside the block ', z);
//         console.log('Accessing x inside the block', x);     
//           }
//          console.log('Accessing z inside the function and outside the block ', z);//z is not defined
// }
//console.log('Accessing x outside the function', x); //x is not defined

// demo()
if(true){
    var b = 30//var is function scoped and can be accessed anywhere in the function or globally if declared outside the function    
    const c = 40// const is block scoped and can be accessed only inside the block
    console.log('Accessing b and c value inside the block ', b, c);    
}
console.log('Accessing b outside the block ', b); //b is function scoped and can be accessed anywhere in the function or outside the block if declared outside the function
//console.log('Accessing c outside the block', c); // c is not defined 
