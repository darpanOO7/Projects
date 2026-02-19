// let div = document.querySelector("div");
// console.log(div)

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));

// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "newClass")); 

// let div= document.querySelector("div");

// div.style.backgroundColor ="aqua";

// let newBtn = document.createElement("button");
// newBtn.innerText="Click Me"
// console.log(newBtn); // with bove process we got it in console 
// how to get it on our webpage
//we Use add / Insert Element
 
// let div= document.querySelector("div");
// div.append(newBtn); // for append = for adding lasy
// div.prepend(newBtn); // for adding 1st
// div.before(newBtn); // dding before div
// div.after(newBtn); // adding after div

let newHeading = document.createElement("body");//create
newHeading.innerHTML = "<i>This is a new heading!</i>"

document.querySelector("body").prepend(newHeading);
//              or
// document.querySelector("body")
// body.prepend(newHeading);