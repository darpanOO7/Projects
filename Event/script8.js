let btn1 =document.querySelector("#btn1");

// btn1.onclick=(e)=>{
//     console.log("you clicked on button");
//     let a =25;
//     a++;
//     console.log(a);
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX, e.clientY);
//}

btn1.addEventListener("click", (evt)=>{ // callback/function
    console.log("button was clicked - handler1");
    // console.log(evt);
    // console.log(evt.type);
    // console.log(evt.target);
});

btn1.addEventListener("click", ()=>{ 
    console.log("button was clicked - handler2");
});

const handler3 = ()=>{ 
    console.log("button was clicked - handler3");
}

btn1.addEventListener("click", handler3);

btn1.addEventListener("click", ()=>{ 
    console.log("button was clicked - handler4 ");
});

// let box =document.querySelector("#box");

// box.onmouseover=()=>{
//     console.log("you are hovering on box"); 
//     box.style.backgroundColor="red";
// }

// btn1.removeEventListener("click", ()=>{ 
//     console.log("button was clicked - handler3");
// });
//we have to do this(above) but it takes timw
//make its variavle then save add as callback

btn1.removeEventListener("click", handler3);
//we passed callback as variable
