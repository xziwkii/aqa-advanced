const numbers = [1, 2, 3, 4, 5];
const newArray = numbers.map(function(element, index) {
    return element * index;
});
console.log(newArray);