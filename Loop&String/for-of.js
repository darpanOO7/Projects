/*
//it is used to give loop to strings and array
for(let val of strval){  //variable  ,  string value
//do somework
//there is nothing updation initialization stopping condn
}
*/
let str="Apna College"; //

for(let i of str){
    console.log("i=",i);
}

// str = We get a single value  of each

let size=0;
for(let i of str){
    console.log("i= ",i);
    size=i++;
}
