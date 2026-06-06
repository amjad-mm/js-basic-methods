let arr =["amjad","afham","ashik"]
for(i=0;i<arr.length;i++){
    console.log(arr[i])
}// iteration through the array


let arr =[12,34,54,32,43]

let result = arr.map((num)=> num *2);
console.log(result)/// creates a new array by transforming every element. 


let arr =[12,34,54,32,43]

let result = arr.filter((num)=> num >50);
console.log(result) //returns only the elements that satisfy a condition.


let arr =[22,34,21,45,43,55,43]

let result=arr.reduce((acc,value)=> acc+value,0);
console.log(result)    ///executes a callback on each array element and reduces the array into a single value such as a sum, average, maximum, or object.