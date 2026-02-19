// Loops And Srings  
//Loop (Initialization,Stopping Condition,Updation)
/*
//1)For Loop
for(let i=1;i<=5;i++){
    console.log("for loop");
} 
let sum=0;
for(i=1;i<=5;i++){
    sum=sum+i;
}
console.log("sum=",sum);

let sum=0;
for(i=1;i<=5;i++){
    console.log("i=",i);//5 values
}
console.log(i);

//2)While Loop
let i=1;
while(i<5){
    console.log("i=",i);
    i++;
}

let i=0;
while(i<15){
    console.log("apna College");
    i++;
}


//3)Do-While Loop
let i=2
do{
    console.log("Apna College");
    i++;
}while(i<=20)


//4)For-of Loop ---> for(let val of strVal)
str="Apns College";
for(let i of str){ 
    console.log("i=",i);
}


//for-in Loop
let student={
    name:"Rahul Kumar",
    age:20,
    cgpa:7.5,
    isPass:true,
};

for(let i in student){
    console.log(i);
}

for(let key in student){
    console.log("key=",key,"value=",student["key"]);
}


let n=100;
for(i=1;i<=n;i++){
    if(i%2==0){            //i%2!==0
        console.log("i=",i);
}


let gameNum=25;
let userNum=prompt("Guess the Game Number");
while(userNum!=gameNum){
    if(userNum!=gameNum){
        console.log("You Have Won The Game");
    }else{
        console.log("You Have Lost The Game Pls Try Again");        
    }
}


let str="Apna College";
let str2='Welcome Students';
console.log(str[3]);

//template Literals
let specialString=`this is a template literals`;
console.log(specialString);

//backtick  --> Use To Add Expressions
let obj={
    item="pen",
    price=25,
};
console.log("The cost of item "obj.item," is " ${object.price}" rupees" );


let str="  Apna College   ";
let str2='  Welcome Students  ';
str=str.trim;
/*
console.log(str.toUpperCase);
console.log(str2.toLowerCase);
console.log(str);

//str.slice
let str="abcdefg";
let str2="xyz";
//str=str.slice(1,5);
//console.log(str);
//Concat
let res=str.concat(str2);
console.log(res);

console.log(str.replace("cde","123"))

//str.charAt(idx)
let str4="ILOVEJS";
console.log(str4.charAt(3));
*/
//let str="darpaningole";
//str1="a"+str+str.length;
//console.log(str1);

let fullName=prompt("Type your fullname without spacing:");
let userName="@"+fullName+fullName.length;
console.log(userName);