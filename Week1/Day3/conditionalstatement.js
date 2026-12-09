//use if--else when you know range conditions or if multiple logical operators are required.    
// let marks = 40

// if(marks>80){
//     console.log('distinction');
// }
    
// else if(marks>60){
//      console.log('First class');
    
//  }
//  else if(marks<30){
//     console.log("failed");
    
// }
//  else{
//      console.log('Second class');  
//  }
//
// switch (key) {
//      case value:        
//          break;
//      default:
//          break;
//  }
//use switch when one variable can have many fixed values.
 let alertType = "confirm"
switch(alertType){
    case "simple":
        console.log("simple alert");
        break
    case "confirm":
        console.log("confirm alert");
        break
    case "prompt":
        console.log('prompt alert');
        break
    default:
        console.log('invalid alert');
}