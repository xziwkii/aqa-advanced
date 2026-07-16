const numbers = [10, 20, 30, 40, 50];
const sum = numbers.reduce(function(accumulator, element) {
    return accumulator + element;
}, 0);
console.log(sum);