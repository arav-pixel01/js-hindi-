//var c =300;

let a =300;

if(true)
    {
 let a = 10;
const b =20;
console.log("INNER: ",a);
}

//console.log(a);
//console.log(b);
//console.log(c);// it gives the value 30 so we dont use var

// under curly braces local scope
//out of curlt braces global scope
  
//## scope level and mini hoisting ##
 
function one(){
const username="hitesh"
function two(){
    const website="youtube"
    console.log(username);
}
//console.log(website);
two()
}
//one()

if(true){
    const username = "hitesh";
    if(username === "hitesh"){
        const website ="youtube";
        console.log(username + website);
    }
    //console.log(website);
}
//console.log(username);


//++++++++++++++++++++++++++++ INTERESTING  +++++++++++++++++++++++++
addone(5);
function addone(num){  // ye kaam krega jbb function ko call krenge tbb
    return num+1;
}



addtwo(5);
const addtwo = function(num){  // ye  nhi krega kyuki is function ko hi hmne kisi variable m store krr dia h
    return num+2;
}

// isko baad m call krenge to access kr skte h
