/*
for(let key in objVar){ // obj = student
//do somework
}
*/

let student={  //object
    name:"Darpan Ingole",
    age:20,
    cgpa:8.5,
    isPass: true
}

for(let i in student){
    console.log(i);
}

for(let key in student){
    console.log("key= ",key,"value= ",student["key"]);
}