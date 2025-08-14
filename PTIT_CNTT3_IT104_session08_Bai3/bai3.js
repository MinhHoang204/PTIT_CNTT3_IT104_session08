function reverseArray(arr) {
    return arr.slice().reverse();
}
var numbers = [1, 2, 3, 4];
var reversedNumbers = reverseArray(numbers);
console.log(reversedNumbers);
var strings = ["a", "b", "c"];
var reversedStrings = reverseArray(strings);
console.log(reversedStrings);
