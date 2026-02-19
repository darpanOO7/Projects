//Conditonal Statement :-
//i) if statement :
/*
let color;
if(mode=== "dark-mode") { // if this conditon is true then below will take place
    color="black",
}; 
*/
let age=15;

if(age>=18) {
    console.log("you can vote");
}

if(age<18) {
    console.log("you cannot vote");
}

let mode="dark";
let color;

if(mode==="dark"){
    color="black";
}
if(mode==="light"){
    color="white";
}

console.log(color);