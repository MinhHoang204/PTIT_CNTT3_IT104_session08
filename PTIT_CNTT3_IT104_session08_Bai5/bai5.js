function findFirstEven(arr) {
    return arr.find(function (item) { return typeof item === "number" && item % 2 === 0; });
}
var numbers = [1, 3, 7, 8, 10];
console.log(findFirstEven(numbers));
var mixed = ["a", 5, 11, 20, "hello"];
console.log(findFirstEven(mixed));
var noEven = [1, 3, 5];
console.log(findFirstEven(noEven));
