function makeAverage(numbers) {
    let sum = 0;
    for(const num of numbers) {
        sum = sum + num;
    }
    const avg = sum / numbers.length;
    return avg;
}
const number = [45, 34, 89, 83, 57];
const result = makeAverage(number);
console.log("The average is: ", result);