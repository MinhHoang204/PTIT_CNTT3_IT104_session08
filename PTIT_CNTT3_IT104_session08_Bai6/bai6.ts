function findElement<T>(arr: T[], value: T): T | undefined {
  return arr.find(item => item === value);
}

const numbers = [1, 3, 5, 7, 9];
console.log(findElement(numbers, 5)); 
console.log(findElement(numbers, 10));

const strings = ["apple", "banana", "cherry"];
console.log(findElement(strings, "banana")); 
console.log(findElement(strings, "grape")); 