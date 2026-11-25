//let a = 5
//let b = 7
//console.log(a+b)
/*function add(){
    const a =10
    const b=20
}
add()
let b=30
console.log(b)
let sum = function () {
    console.log(10+20)
}
sum()
console.log("start")
setTimeout(()=>{
    console.log("delayed time")},5000)
    console.log("waiting")
    console.log("end")
const mypromise = new Promise((resolve,reject)=>{
let orderPlaced = false;
if(orderPlaced){
    resolve("order successfull");
}else{
    reject("order rejected");
}
})
mypromise.then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("no orders");
});

async function getDatas(){
    return "hello world"
}
getDatas().then((res)=>{
    console.log(res)
})
function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
        console.log("delayed time")},2000
    })}
async function display(){
    console.log("start")
    let res= await getDatas();
    console.log(res);
    console.log("end")
}
display()*/
function getDatas() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("delayed time");
            resolve();
        }, 2000);
    });
}

async function display() {
    console.log("start");
    let res = await getDatas();
    console.log(res);
    console.log("end");
}

display();
