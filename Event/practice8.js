let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currMode ="light";

// modeBtn.addEventListener("click",()=>{
// //     console.log("you are tryimg to change mode");
//     if(currMode ==="light"){
//         currMode = "dark";
//         document.querySelector("body").style.backgroundColor ="gray";
//     } else {
//         currMode="light";
//         document.querySelector("body").style.backgroundColor ="white";    
//     }

//     console.log(currMode);
// });

modeBtn.addEventListener("click",()=>{
  if(currMode ==="light"){
        currMode = "dark";
        body.classList.add("dark");//we also have to remove it
        body.classList.remove("light");
    } else {
        currMode="light";
        body.classList.add("light");   
        body.classList.remove("dark"); 
    }

    console.log(currMode);
});