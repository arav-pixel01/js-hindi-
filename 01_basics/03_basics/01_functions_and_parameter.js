function sayMyName(){
console.log("H");
console.log("I");
console.log("T");
console.log("E");
console.log("S");
console.log("H");
}

//sayMyName();

function addTwoNumber(num1,num2){
      let result =num1+num2;
      return result;
     
const result =addTwoNumber(5, 10);

function loginUserMessage(username){
if(username === undefined){
    console.log("Please enter a username");
    return;
}
return `${username} just logged in`;

}
//console.log(loginUserMessage("hitesh"))
console.log(loginUserMessage());

// function and objects

function calculateCartPrice(num1){
    return num1;
}

console.log(calculateCartPrice(200, 400, 500));

const user = {
username: "hitesh",
price: 199,
}

function handleObject(anyobject){
    console.log(Username is &{anyobject.username} and preice is &{anyobject.price})
}

handleObject({
    username:"sam",
    price: 399
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}
//console.log(returnSecondValue(myNewArray));

console.log(returnSecondValue([200, 400,500, 10000]));