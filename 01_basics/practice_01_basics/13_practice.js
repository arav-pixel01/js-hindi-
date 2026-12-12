let arr = [12, 5, 8, 3, 15, 6, 9, 20];

let count = 0;
let sum = 0;

for(let i = 0; i < arr.length; i++){

    let isPrime = true;

    if(arr[i] <= 1){
        isPrime = false;
    }

    for(let j = 2; j < arr[i]; j++){
        if(arr[i] % j == 0){
            isPrime = false;
            break;
        }
    }

    if(isPrime){
        console.log(arr[i]);
        count++;
        sum += arr[i];
    }
}

console.log("Total Prime:", count);
console.log("Sum:", sum);//sum