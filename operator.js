let a=5;
let b=7;
let c= 9;
let d=11;
let e=13;
console.log("a+b: ",a+b);
console.log("a-b: ",a-b);
console.log("a*b: ",a*b);
console.log("a%b: ",a%b); // remainer by %
console.log("a/b: ",a/b); 
console.log("a++:",a++); // increment a++ = a+1
console.log("a**b:",a**b); //power
console.log("a--:",a--); // increment a-- = a-1

// unary Operator (only one sign )

a++;
console.log("a++ =",a);


//decrement 
a--;
console.log("a-- =",a);

// a++ (Post Increment) ,  ++a (Pre Increment)

console.log("++a =",a++);
console.log("new a = ",a);

/* --a = 4 , a-- = 5 , a= 4 */

// 2)Assignment Operator 
// = += -= *= %= **=

a+= 3; // a=a+3
console.log("a+= ",a);
b-= 4; // b=b-4
console.log("b-= ",b);
c*= 5; // c=c*5
console.log("c*= ",c);
d%= 7; // d=d%7
console.log("d%= ",d);
e**= 9; // e=e**9
console.log("a**= ",e);

// 3)Comparison Operator
/* equal to == , equal to & type ===
Not Equal to != , Not equal to & type !== */
/* comparison operator :
  > , >= , < , <=
 */
console.log("5==2",a==b); // we get boolean value by this
// we get false or true

console.log("5!=2",a!=b);

/* this case shouldn't happen for this we have 
    ===  Equal to and type  */
    let g=4;
    let h="4";
console.log("a===b: ",a===b);

// < > <= >=
console.log("a>b: ",a==b);
console.log("a>=b: ",a>=b);
console.log("a<b: " ,a<b);
console.log("a<=b: ",a<=b);

// 4) Logical AND&& , OR || NOT ! 
let cond1= a>b;
let cond2= a===5;
let cond3= a<b;
let cond4= c<b;
console.log("cond1&&cond2 :",cond1&&cond2);
console.log("cond2||cond3 :",cond2||cond3); 
console.log("!(a<b)=",!(a<b)); //false case



