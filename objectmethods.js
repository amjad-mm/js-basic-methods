function greet() {
    console.log(this.name);
}

let user = {
    name: "Amjad"
};

greet.call(user);  /// call to return the user from the object to fumctioin

function greet(city,place){
    console.log(this.name,city,place)
}

let user={
    name:"amjad",
}

greet.apply(user,["kondotti","kakkancheri"]) //same like the call but argument passes as a arry


function greet(){
    console.log(this.name)
}

let user={
    name:"amjad",
}

let newfunction=greet.bind(user);
newfunction() ///return a new function instead of the 