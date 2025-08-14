function findFirstEven<T>(arr: T[]): T | undefined {
  return arr.find((item) => typeof item === "number" && item % 2 === 0);
}

const numbers = [1, 3, 7, 8, 10];
console.log(findFirstEven(numbers)); 

const mixed = ["a", 5, 11, 20, "hello"];
console.log(findFirstEven(mixed)); 

const noEven = [1, 3, 5];
console.log(findFirstEven(noEven)); 