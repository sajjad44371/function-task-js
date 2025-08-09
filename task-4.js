//count zero in a string
function count_zero(binaryString) {
    let count = 0;
    for(const char of binaryString) {
        if(char === "0") {
            count++;
        }
    }
    return count;
}
const str = "0001101101101011101101";
const result = count_zero(str);
console.log("Total zero is: ", result);