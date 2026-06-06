let arr =["name","amjad","afham","ranan"]
console.log(arr.indexOf("afham")) // return first matching index


let arr =["name","amjad","afham","ranan"]
console.log(arr.lastIndexOf("afham")) // return last matching index


let arr =["name","amjad","afham","ranan"]
console.log(arr.includes("amjad")) // check the existecne of the item


let arr=[23,43,54,32,34,56,89]
let result=arr.find(num => num>25);
console.log(result) //find first codition satitisfying element find take each element from the array and passes to the parameter on the function


let arr=[23,43,54,32,34,56,89]
let result=arr.findIndex(num => num>25);
console.log(result) //return the index number of the condition satitisfyig elemnet

