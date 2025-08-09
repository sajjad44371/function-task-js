function evenOddCalculation(number) {
    if(number % 2 === 0) {
        const result = number / 2;
        console.log("Given number is even");
        return result;
    } else {
        const result = number * 2;
        console.log("Given number is odd");
        return result;
    }
}

const result = evenOddCalculation(12);
console.log("The result is: ", result);