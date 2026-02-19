const product = {
    title: "New Gen Ball Pen",
    rating: 4,
    offer: 5,
    price: 270,
    deal: true,
};

console.log(product);

//Asynchronous
console.log("one");
console.log("two");

setTimeout(() => {
    console.log("hello!");
},10000) // Timeout

console.log("three");
console.log("four");
