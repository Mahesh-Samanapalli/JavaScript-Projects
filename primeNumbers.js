function checkPrimeNumber(number){
    let numberofDivisors = 0;
    for(let i = 1;i<=number;i++){
        if(number%i == 0){
            numberofDivisors++;
        }
    }
    if(numberofDivisors == 2){
        console.log("Prime Number: " + number);
    }else{
        console.log("Not a Prime Number: " + number);
    }
}
checkPrimeNumber(13);
checkPrimeNumber(15);
checkPrimeNumber(17);
checkPrimeNumber(19);
checkPrimeNumber(21);
checkPrimeNumber(23);
checkPrimeNumber(25);
checkPrimeNumber(27);
checkPrimeNumber(29);
checkPrimeNumber(31);
checkPrimeNumber(33);
checkPrimeNumber(35);