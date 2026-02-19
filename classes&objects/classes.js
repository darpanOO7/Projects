// // const student = {
// //     fullName: "shradha khapra",
// //     marks 98.8 ,
// //     printMarks: function () {
// //         console.log("marks=",marks)
// //     }
// // }
 
// //how to make a prototype

// // const employee = {
// //     calcTax() {
// //         console.log("tax rate is 10 %");
// //     }
// //     // we can also write it like this
// //     // calcTax2 : function() {
// //     //     console.log("tax rate is 10 %");
// //     // }
// // }

// // const karan1 = {
// //     salary : 50000,
// //     calcTax() {
// //         console.log("tax rate is 30 %");
// //     }
// // };
// //  const karan2 = {
// //     salary : 50000,
// // };
// //  const karan3 = {
// //     salary : 50000,
// // };
 
// // const karan4 = {
// //     salary : 50000,
// // };

// // karan1.__proto__ = employee ;
// // karan2.__proto__ = employee ;
// // karan3.__proto__ = employee ;
// // karan4.__proto__ = employee ;

// //Classes 

// // Inheritance 

// class person {
//     constructor(name) { 
//         this.species = "homo sapiens";
//         this.name=name;
//     }
//     eat() {
//         console.log("eat")
//     }
// }

// class Engineer extends person {
//     constructor(name) {
//         console.log("enter child constructor")
//         super(name); 
//     }
//     work() {
//         super.eat()
//         console.log("solve Problems")
//     }
// }

// let engObj = new Engineer("shradhe");


//Error Handling

let a = 5;
let b = 10;
console.log("a =",a);
console.log("b =",b);
console.log("a+b =",a + b);
try{
    console.log("a+b =",a + c); //if error occurs it'll stop exexution
} catch(err) {
    console.log(err);
}
console.log("a+b =",a + b);
console.log("a+b =",a + b);
console.log("a+b =",a + b);
console.log("a+b =",a + b);

//if we are getting error then remaing code will not work
//it wil stop at the point of error
//for it we use try-catch errow
//we use this  on who might cause error