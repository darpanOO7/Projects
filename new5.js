//Functions & Methods
// function myFunction(){
//     console.log("Welcome to Apna College");
//     console.log("We are learning JS");   
//     a =  5+8;
//     console.log("this is value of a =",a);
// }
// myFunction();
// myFunction();
// myFunction();
// function myFunction(msg,n){
//     console.log(msg*n);
// }
// console.log("i love js",100);//we get output
// myFunction("i love js",100);//we get NAN = not a number

//Formula (a+b)^2 = a^2+2ab+b^2:-
// function myFunction(msg,a,b){
//     console.log(msg,a*a+2*a*b+b*b);
// }
// myFunction("(a+b)^2=",2,3);

// return keyword
// sum=(3,4);
// function sum(x,y){
//     s=x+y;
//     return s;
// } 
// let val=sum(3,4)
// console.log(val)

//Arrow Function :- //
/* 
//Sum Function
 function sum(a,b){
    return a+b;
 }
//Multiplication Function
function mul(a,b){
    return a*b;
}
*/
// we have a easy way for this arrow function
/*  

const function=(param 1,param 2)=>{

}
*/
//lets create sum function but using arrow
// const arrowsum=(a,b)=>{
//     console.log("a+b",a+b);
//     console.log("a*b",a*b);
//     console.log("a**b",a**b);
//     console.log("a/b",a/b);
//     console.log("a%b",a%b);
// }
// const printHello=()=>{
// console.log("hello");
// }

//practice XXXXXXXXXXXXXX(Try Again) (Worked)
// function countvowels(str){
//     let count=0;
//     for(const char of str){    
//     if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u")
//         count++;
//     }
//     return count;
// };

// // create using arrow function for same task
// const countvow=(str)=>{
//     let count=0;
//     for(const char of str){
//     if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u")
//         count++;
//     }
//     return count;
// };

//forEach Loop in Array  :- "abcd".toUpperCase() - this is a method
//methods are just like functions

//For Each Loop in Array

// Array.forEach(callBackFunction)

// function abc(){
//     console.log("hello");
// }

// function myFunction(abc){
//     return abc;
// }

// Array.forEach(callBackFunction)

// let arr=[1,2,3,4,5];
// arr.forEach(function printval (val){
//     console.log(val);
// });

// let arr=["pune","delhi","mumbai"];
// arr.forEach(function printcal (val){
//     console.log(val.toUpperCase);
// });
  
//parameter in ForEach
//  value  ,  ibdex  ,  array
// let
// arr.forEach((val,indx)=>{
//     console.log(val.toUpperCase(),idx);
// });

// arr.forEach((val,idx,arr){
//     console.log(val.toUpperCase(),idx,arr);
// });

//practice-forEachLoop (square of each value)
// let arr=[1,2,3,4,5];

// arr.forEach((val)=>{
//     console.log(val**2)
// });

// let nums=[67,52,39];
// let calcsquare=(num)=>{
//     console.log(num*num);
// };
// nums.forEach(calcsquare);

//some more array methods :
//Map :-
// arr.map(callbackFnx(value,index,array))

// let nums=[67,52,39];

// let newArr=nums.map((val)=>{
//     return val;
// });
// console.log(newArr);

//3) Filter :-
// let arr=[1,2,3,4,5,6,7];

// let newArr=arr.filter((val)=>{
//     return===0;
// });
// console.log(newArr);

//4) Reduce  -> XXXXXXXXXXXX
// const arr1=[1,2,3,4];
// const initialvalue=0;
// const.sumwithInitial=array.reduce(
//     (accumulator,current value)=>accumulator+current value;
//     initial value;
// );
// console.log(sumwithInitial);

// let arr=[1,2,3,4]   
// const sumArray=arr.reduce((res,current)=>{
//     return res+current;
// })
// console.log(sumArray); //Single Output

// let arr=[5,4,6,2,1,3]   
// const output=arr.reduce((result,curr)=>{
//     return result+curr?result:curr;
// });
// console.log(output);

// Lets Practice
//array Filter
// let arr=[90,80,91,85,65,97,73]
// let newArr=arr.filter((val)=>{
//     return val>90;
// });
// console.log(newArr);
 