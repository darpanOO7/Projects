// 1st Question
// let h2 = document.querySelector("h2");
// console.dir(h2);
 
// h2.innerText =h2.innerText + "from apna College Students"


// 2nd Question
let div = document.querySelectorAll(".box");
let idx =1;
// console.log(div);
// console.log(div[0]); // to access 1st element
// console.log(div[1]); // to access 2nd element
// console.log(div[2]); // to access 3rd element

// div[0].innerText = "new unique value 1";
// div[1].innerText = "new unique value 2";
// div[2].innerText = "new unique value 3";

//we want it more easier so we'll use loop
//dont forget we use bCKTICKS HERE
for (divs of div){
    divs.innerText=`New Unique Value ${idx}`; 
    idx++;
}