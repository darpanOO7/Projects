//practice1
//              Ace Academy
// let DATA ="secret information";

// class User {
//     constructor(name, email){
//         this.name=name;
//         this.email=email;
//     } 
    
//     viewData() {
//     console.log("Website Data=",DATA)
//     }
// }

// let student1 = new User("shradha","shradhaabc@email.com");
// let student2 = new User("darpan","darpanabc@email.com");

// let teacher1 = new User("sneha","snehaabc@email.com");
// let teacher2 = new User("aman","amanabc@email.com");

// console.log(student1);
// console.log(student2);
// console.log(student1.viewData());

// console.log(teacher1);
// console.log(teacher2);
// console.log(teacher2.viewData());

// Practice 2

let DATA ="secret information";

class User {
    constructor(name, email){
        this.name = name;
        this.email = email;
    } 
    
    viewData() {
        console.log("Website Data=",DATA)
    }
}

class Admin extends User {
    constructor (name, email) {
        super(name, email);
    }
    editData() {
        DATA = "some new value";
    }
}

let student1 = new User("shradha","shradhaabc@email.com");
let student2 = new User("darpan","darpanabc@email.com");

let teacher1 = new User("sneha","snehaabc@email.com");
let teacher2 = new User("aman","amanabc@email.com");

let admin1 = new Admin("admin","admin@gmail.com") // to process this we need constructor

console.log("student1=",student1);
console.log("student2=",student2);
console.log("student1=",student1.viewData);

console.log("teacher1=",teacher1);
console.log("teacher2=",teacher2);
console.log("teacher2=",teacher2.viewData);

console.log("admin1=",admin1);
console.log("admin1=",admin1.viewData);
