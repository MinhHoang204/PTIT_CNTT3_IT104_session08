function findElement(arr, value) {
    return arr.find(function (item) { return item === value; });
}
var numbers = [1, 3, 5, 7, 9];
console.log(findElement(numbers, 5));
console.log(findElement(numbers, 10));
var strings = ["apple", "banana", "cherry"];
console.log(findElement(strings, "banana"));
console.log(findElement(strings, "grape"));
