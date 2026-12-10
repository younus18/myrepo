//array is collection of elements of similar or different data types.
//array is non primitive data type
// let name = 'hari'
// let age = 34

//array of element
//index start from 0
let arr = ['Hari',34,true]

//length - no of element present in the array
console.log(arr.length);//3

 //print the complete array
console.log(arr);//['Hari',34,true]

//print the specific element using index
console.log(arr[0]);//Hari
console.log(arr[2]);//true

//print the undefined index
console.log(arr[3]);//undefined

//add elements to the array
arr[3] = 'Welcome'
console.log(arr);//[ 'Hari', 34, true, 'Welcome' ]
console.log(arr[0],arr[1]);//Hari 34

//change the value of the specific index
arr[1]= 30
console.log(arr); //[ 'Hari', 30, true, 'Welcome' ]

//push() - add new elements at the end of the array and return new length of the array
arr = ['Hari',34,true]
 console.log(arr.push("undefined",'Playwright'));//5
console.log(arr);//[ 'Hari', 34, true, 'undefined', 'Playwright' ]

//pop() - Removes the last element from an array and returns it. 
// If the array is empty, undefined is returned and the array is not modified.
let popMethod = arr.pop()
console.log(popMethod);//Playwright
 console.log(arr); //[ 'Hari', 34, true, 'undefined' ]

//unshift()-Inserts new elements at the start of an array, and returns the new length of the array.
let unshiftarray = arr.unshift('mango',100)
console.log(unshiftarray);//6
 console.log(arr);  //[ 'mango', 100, 'Hari', 34, true, 'undefined' ]

//shift()-Removes the first element from an array and returns it. 
// If the array is empty, undefined is returned and the array is not modified.
 let shiftedArray = arr.shift()
 console.log(shiftedArray);//mango
 console.log(arr);// [ 100, 'Hari', 34, true,'undefined' ]

//slice() - extract the portion of the array and it will not modify the original array. 
// It returns a new array containing the extracted elements.
let slicedArray = arr.slice()
 console.log(slicedArray);//[ 100, 'Hari', 34, true,'undefined' ]
//The beginning index of the specified portion of the array.
//  If start is undefined, then the slice begins at index 0.
//The end index of the specified portion of the array. 
// This is exclusive of the element at the index 'end'. 
// If end is undefined, then the slice extends to the end of the array.
 let slicedArray1 = arr.slice(1,4)
  console.log(slicedArray1);//[ 'Hari', 34, true ]
  console.log(arr);//[ 100, 'Hari', 34, true,'undefined' ]

//splice() - add element,delete element from the array and it will modify the original array.
//first index- start index-The zero-based location in the array from which to start removing elements.
//second index- end index -delete count-The number of elements to remove. If end is 0, no elements are removed.
//return - An array containing the elements that were deleted.
//Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
 let splicedArray = arr.splice(2,2)
 console.log(splicedArray); //[ 34, true ]
  console.log(arr);//[ 100, 'Hari', 'undefined' ]

// items  - Elements to insert into the array in place of the deleted elements.
let splicedArray1 = arr.splice(1,1,'sai','sreeni','sanjeev')
 console.log(splicedArray1); //[ 'Hari' ]
 console.log(arr); //[ 100, 'sai', 'sreeni', 'sanjeev', 'undefined' ]

//includes()-Determines whether an array includes a certain element, returning true or false as appropriate.
console.log(arr.includes(100));//true

//reverse()-Reverses the elements in an array in place. 
// This method mutates the array and returns a reference to the same array.
console.log(arr.reverse());//[ 'undefined', 'sanjeev', 'sreeni', 'sai', 100 ]

//join()-Adds all the elements of an array into a string, separated by the specified separator string.
//A string used to separate one element of the array from the next in the resulting string.
//  If omitted, the array elements are separated with a comma.
console.log(arr.join());//undefined,sanjeev,sreeni,sai,100 
console.log(arr.join('-')); // undefined-sanjeev-sreeni-sai-100

//map- transfer every element into new array
//Calls a defined callback function on each element of an array, and returns an array that contains the results
//callbackfn -A function that accepts up to three arguments. 
// The map method calls the callbackfn function one time for each element in the array.
//thisArg -An object to which the this keyword can refer in the callbackfn function.
//  If thisArg is omitted, undefined is used as the this value.
 let arr1 = [100,110,250,268]
 console.log(arr1.map((num)=>num*2)); //[ 200, 220, 500, 536 ]

 //filter()-to filter out specific element based on the condition.
//Returns the elements of an array that meet the condition specified in a callback function.
let arr2 = [1,2,3,4,5]
 console.log(arr2.filter((num)=>num>1)); //[ 2, 3, 4, 5 ]