let arr =[12,14,56,43,54,54]
console.log(arr.slice(0,1))///Returns a portion of an array without changing the original array.


let arr=["amjad","aswin","asif"]
arr.splice(1,2,"afham","jazeel")
//(starting index, deletecount, item1,item2)
console.log(arr)
//Adds, removes, or replaces elements in the original array.


let arr =["amjad","afam","aswin"]
console.log(arr.toString())  ///convert all array items into a comma-seprated string



let arr=[12,34,56,43,44]
console.log(arr.at(1)) ///return the elemtnt at the specific element 


let arr =["Html","javascript","python","kotlin"]
console.log(arr.join("-")) // comnbain arry items into a string using a specifid seperator


let arr=["html","javascript","python","kotlin","css"]
console.log(arr.pop()) /// removes and returns the last element of an array.


let arr=["html","javascript","python","kotlin","css"]
console.log(arr.push("c#"))    //push() adds one or more elements to the end of an array. 


let arr = [10,20,30];
arr.shift();
console.log(arr);
//remove the first element unshift to add fist elemnt


let a = [1,2];
let b = [3,4];

console.log(a.concat(b)); //merge the arrays