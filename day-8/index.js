let firstname="john";
let lastname="doe";
console.log(firstname,lastname)
let num=20;
console.log(num)
let float=5.6
console.log(float)
let bool=true
console.log(typeof bool)

let num1=20;
let num2=30;

console.log(num1==num2)

if(num1<num2){
    console.log("I won...")
}else{
    console.log("You loss...")
}




if(num1<num2){
    console.log("I won...")
}else if(num1>num2){
    console.log("You loss...")
}else if(num1==num2){
    console.log("You are looser")
}else{
    console.log("I am winner")
}

let arr=[1,"name",3.6,true,false,null,undefined,[2,4,5]];
let lastindex=arr.length-1;
console.log(lastindex)
console.log(arr.length)
arr.push(6);
console.log(arr)
arr.pop();
console.log(arr);
console.log(arr[arr.length-1]);
arr[3]=18;
console.log(arr)
arr[0]="my name is yo";
console.log(arr);