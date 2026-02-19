//Operator & Conditional Statements
/*
//1) Arithmetic Operator (+,-,*,/)
let a=5;
let b=2;
console.log("a+b=",a+b);
console.log("a*b=",a*b);
console.log("a-b=",a-b);
console.log("a/b=",a/b);


//5)Modulus % = Remainder
console.log("a%b=",a%b);

//6)Exponential --> Power a ^ b
console.log("a**b=",a**b);

//7)Increment  --> a+1=a++ 
console.log("a++=",a++)

//Decrement
console.log("a--=",a--)

//a++= Post Increment , ++a = pre Increment
*/
/* 
//2) Assignment Operator ( =,+=,-=,*=,%=,**= )
//a+=4 == a=a+4 --> 9
let a=5;
let b=2;
console.log("a =",a+4);
console.log("b =",b-4);
console.log("a =",a*4);
console.log("a =",a%4);
console.log("a =",a**4);



//3) Comparison Operator (Boolean value) equal == , Equal to & type === , Not Equal to != , NotEqual to & type !==
//  > , >= , < , <=
let a=5 //Number
let b="5" //String  --> string gets converted to number
console.log("a==b",a==b);
// we get this but this case shouldn't occur we have equal to & type

//4) Logical Operator ( Boolean Value)
//And && , Or || , Not !
let a=6
let b=5;

let cond1=a>b; //true
let cond2=a===b //false
console.log("cond1&&cond2=",cond1&&cond2);
console.log("cond1||cond2=",cond1||cond2); 


//Conditional Statement
//1)else-if statement 
let age=20;
if(age<18){
    console.log("you can vote 1");
}else if(age>20){
    console.log("you can vote 2");
}else(age<50){
    console.log("you can vote 3");
}

// Special (Ternary)  Operator
let age=25
//condition?True O/P:False O/P = a?b:c
let result=age>18?"adult":"not adult";
console.log(result);

alert("Hello! Pls Tell me a number & i'll tell you if its a multiple of 5");
let num=prompt("enter a number");
if(num%5===0){
    console.log("Is Multiple of 5");
}else{
    console.log("Is Not Multiple of 5");
}
*/
let score=prompt("Please tell me your Score & i'll Calculate your grade");

if(score>=90&&score<=100){
    console.log("A Grade",);
}else if(score>=80&&score<=89){
    console.log("B Grade",);
}else if(score>=70&&score<=79){
    console.log("C Grade",);
}else if(score>=60&&score<=69){
    console.log("D Grade",);
}else if(score>=50&&score<=59){
    console.log("E Grade",);
}else{
    console.log("Fail",);
}