let arr =[12,34,54,56,]
let [fist,second]=arr
console.log(fist)     ///Destructuring extracts values from arrays or objects into variables.




function coutdown(num){
    if (num ===0){
        return
    }

    console.log(num);

    coutdown(num - 1) //the funtion call it self 
}

coutdown(5)