function reverseArray<T>(arr: T[]): T[] {
  return arr.slice().reverse();
}

const numbers = [1, 2, 3, 4];
const reversedNumbers = reverseArray(numbers);
console.log(reversedNumbers); 

const strings = ["a", "b", "c"];
const reversedStrings = reverseArray(strings);
console.log(reversedStrings); 