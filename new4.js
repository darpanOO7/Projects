//Arrays
//Array of String :-
/* 
let heros=["hulk","iron man","thor","Captain America"]
console.log("heros=",heros)

let str=[97,82,64,76,36];
console.log(str);
console.log(str[2]); if we want all then it'll take too long

//looping over an array
//1)For Loop
console.log("heros=",heros);
for(let idx=0;idx<heros.length;idx++){
    console.log(heros[2]);
}


let heros=["hulk","iron man","thor","Captain America","Ant Man"];
for(let hero of heros){
    console.log(hero);
}
let cities=["delhi","pune","mumbai","kolkata"];
for(let city of cities){
    console.log(city.toUpperCase());
}

let marks=[97,79,84,91,89];
let marks2=marks[0]+marks[1]+marks[2]+marks[3]+marks[4]
let marks3=marks2/marks.length
console.log(marks3);

 //val= 250,645,200,900,50
let price=[250,645,200,900,50];
let offer=10
let sum=0
for(let val of price){
    sum=sum+val;
}
let offerprice=sum/offer;
console.log(offerprice);
*/

// let items=[250,645,200,900,50];//we will use balues of which we can get individual values

// let i=0;
// // for(let val of items){
// //     console.log(`value at index ${i}=${val}`);
// //     let offer =val/10;
// //     items[i] = items[i] - offer;
// //     console.log(`value after offer =${items[i]}`);
// //     i++;
// // }

// for (let i=0;i<items.length;i++){
//     let offer=items[i] / 10;
//     items[i]-=offer;
// }
// console.log(items);

// Array Methods = 1)Push() , 2)Pop() , 3)toString()
// let veggies=["potato","apple","tomato"];
// veggies.push("chiki");
// veggies.push("burger","pizza");
// console.log(veggies);
// // let foodItems=["potato","apple","tomato","papaya"];
// // console.log(foodItems);
// // let delItems= foodItems.pop(); 
// // console.log("delItems=",delItems);
// let foodItems=["potato","apple","tomato","papaya"];
// console.log(foodItems);
// console.log(foodItems.toString());

// let marvel_heros=["Thor","Iron Man","Captain America"];
// let DC_heros=["Batman","Flash"];

// let heros=marvel_heros.concat(DC_heros);
// console.log("The heros are :",heros);

// let marvel_heros=["Thor","Iron Man","Captain America","Black Widow","HawkEye","Hulk"];
// console.log(marvel_heros);
// // marvel_heros.unshift("Antman")
// // console.log("The heros are after Unshift :",marvel_heros);
// console.log(marvel_heros.slice(1,3));

// Splice
let arr=[1,2,3,4,5,6,7];
arr.splice(2,3.102,103);//(starting idx,no. to delete,added at removed place)
console.log(arr);
 