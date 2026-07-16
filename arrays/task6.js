const numbersList = [1,10,14,2,4,5,43,34];
const sortedArray = [...numbersList];
sortedArray.sort(function(a, b) {
    return a - b;
});
console.log(sortedArray);
console.log(numbersList);