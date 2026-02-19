// //Asynchronous
// console.log("one");
// console.log("two");

// setTimeout(() => {
//     console.log("hello!");
// },4000) // Timeout

// console.log("three");
// console.log("four");

// // Callback
// function sum(a,b) {
//     console.log(a+b);
// }

// function calculator(a,b,sumCallback) {
//     sumCallback(a,b);
// }

// calculator(1,2,sum); //cant pass sum with ()

// const hello = () => {
//     console.log("hello");
// }

// setTimeout(hello,6000); // hello is callback


//Callback Hell
//nesting if-else 
// let age=19;
// if(age>=18) {
//     if(age>=60){
//         console.log("senior");
//      }else {    
//         console.log("middle");
//     }
// }else {
//     console.log("child");
// }


// //nested loop
// for(let i=0;i<5;i++) {
//     for(let j=0;j<5;j++) {
//     console.log(j);
//     }
// }


// function getData(DataId) {
//     console.log("data",DataId);
// }
// console.log(getData(2));
// console.log(getData(3));


// function getData(dataId, getNextData) {
//     setTimeout(() => {
//         console.log("data",dataId);
//         if (getNextData) {
//         getNextData();
//         }
//     },4000); 
// }
// getData(1,getData(2))  //(2) we cant use this

// getData(1,()=> {
//     getData(2);
// })

// getData(1,()=> {
//     console.log("getting data 2....");
//     getData(2,()=>{
//         console.log("getting data 3....");
//         getData(3,()=>{
//             console.log("getting data 4....");
//             getData(4);
//         })
//     });
// });



//   Promises
//  let promise=new Promise((resolve,reject)=>{})
// let promise =new Promise((resolve,reject)=> {
//     console.log("I am a Promise");
//     resolve("This is Resolve");
//     // reject("Some Error occured");
// });   

// function getData (dataId,getNextData) {
//     return new Promise ((resolve,reject) => {
//         setTimeout(() => {
//             // console.log("data",dataId);
//             // resolve("sucess");
//             reject("unsucessfull error")
//             if (getNextData) {
//                 getNextData();
//             }
//         },4000);
//     });
// }

//     .then , .catch
//1)for fulfilled
//promise.then((res)=>{})
//2)for reject
//promise.catch((res)=>{})

// const getpromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("i am a Promise");
//         resolve("sucess");
//     })
// };

// let promise = getpromise();
// promise.then((res) => {
//     console.log("promised Fulfilled",res);
// }) 

// promise.catch((err) => {
//     console.log("rejected",err);
// })


//Promise Chains

// function asyncFunc1() { 
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data1");
//             resolve("sucess")
//         },5000);
//     });
// }

// function asyncFunc2() { 
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data2");
//             resolve("sucess")
//         },5000);
//     });
// }

// we can do this inatead of long process
// console.log("fetching data1....");
// let p1=asyncFunc1();
// p1.then((res) => {
//     console.log(res);
// });

// console.log("fetching data2....");
// let p2=asyncFunc2();
// p2.then((res) => {
//     console.log(res);
// });


// console.log("fetching data1....");
// let p1=asyncFunc1();
// p1.then((res) => {
//     console.log("fetching data2....");
//     let p2=asyncFunc2();
//     p2.then((res) => {
//     console.log(res);
// });

// });

// console.log("fetching data1....");
// asyncFunc1().then((res) => {
//     console.log("fetching data2....");
//     asyncFunc2().then((res) => { 
//         console.log("fetching data3....");
//     asyncFunc3().then((res) => { });
// });

// });


// function getData (dataId) {
//     return new Promise ((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data",dataId);
//             resolve("sucess"); 
//         },3000);
//     });
// }

//Promise Chains //we don't need nextdata
// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res) => {
//     console.log(res);
//     });
//     getData(3).then((res) => {
//     console.log(res);
//     });
// })

// console.log("fetching data1....");
// getData(1)
//     .then((res) => {
//             console.log("fetching data2....");
//         return getData(2);
//     })
//     .then((res) => {
//         console.log("fetching data3....");
//         return getData(3);
//     })
//     .then((res) => {
//     console.log(res);
//     });



// Async-Awaits

// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         console.log("weather Data");
//         resolve(200);
//     },4000); 
// });
// };

// async function getWeatherData() {
//     await api();//1st
//     await api();//2nd
// }


function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        console.log("data", dataId);
        resolve("sucess");
    },4000); 
});
};

//Async-await
async function getAllData() {
    await getData(1);//1st
    console.log("fetching data2....");
    await getData(2);//2nd
    console.log("fetching data3....");
    await getData(3);//3rd
    console.log("fetching data4....");
    await getData(4);//4th
    console.log("fetching data5....");
    await getData(5);//5th
}




//Callback Hell
getData(1,()=> {
    console.log("getting data 2....");
    getData(2,()=>{
        console.log("getting data 3....");
        getData(3,()=>{
            console.log("getting data 4....");
            getData(4);
        })
    });
});


//Promise Hell
console.log("fetching data1....");
getData(1)
    .then((res) => {
            console.log("fetching data2....");
        return getData(2);
    })
    .then((res) => {
        console.log("fetching data3....");
        return getData(3);
    })
    .then((res) => {
    console.log(res);
    });



    //if we dont want write call then we use this( cancel getalldata name)
(async function () {
    await getData(1);//1st
    console.log("fetching data2....");
    await getData(2);//2nd
    console.log("fetching data3....");
    await getData(3);//3rd
    console.log("fetching data4....");
    await getData(4);//4th
    console.log("fetching data5....");
    await getData(5);//5th
})();

