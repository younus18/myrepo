//promise- i started the work now but i will get the result later
//it has 3 states pending,resolved,rejected
//promise is an object its not a keyword
//A callback used to initialize the promise. 
// This callback is passed two arguments:
//  a resolve callback used to resolve the promise with a value or the result of another promise, 
// and a reject callback used to reject the promise with a provided reason or error.
let marks1=30
let studentRecord = new Promise((resolve,reject)=>{
    if(marks1>35){
        resolve('passed')  
    }else{
        reject('failed')
    }
})
//console.log(studentRecord)
studentRecord.then(message=>console.log(message))//Attaches callbacks for the resolution and/or rejection of the Promise.
.catch(error=>console.log(error))//Attaches a callback for only the rejection of the Promise.

let marks=30
function getResult(){
    return new Promise((resolve,reject)=>{
 if(marks1>35){
        resolve('passed')  
    }else{
        reject('failed')
    }
})   
}
async function progress(){//the async function always returns a promise.  it may wait time to complete the task.
    // it will return a promise object
    //Other values are wrapped in a resolved promise automatically.
    try{
        const result = await getResult()//The await operator is used to wait for a Promise. 
        // It can only be used inside an async function within regular JavaScript code.    
        console.log(result)
    }catch(error){
        console.log(error)
    } 
}   