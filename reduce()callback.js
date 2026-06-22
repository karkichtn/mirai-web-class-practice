let arr=[23,1,2,6,34,23,4];
//let ans=arr.reduce(callback_fn,initial_value)
let ans=arr.reduce((acc,element,index,arr)=>{
    //console.log(acc,element,index,arr);
    acc+=element;

    return acc;

},10)

console.log(ans);






















let arr = [23, 1, 2, 6, 34, 23, 4];

let ans = arr.reduce((acc, element) => {

    if(element > acc) {
        return element;
    }

    return acc;

}, arr[0]);

console.log(ans);