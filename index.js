let arr = [5,4,6,2,1,3];

const output = arr.reduce((res,curr) =>{
    return res > curr ? res : curr;
});

console.log(output);


