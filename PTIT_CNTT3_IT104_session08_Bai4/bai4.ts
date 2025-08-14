function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const person = { name: "Hoàng", age: 21 };
const job = { title: "Developer", salary: 2000 };

const combined = mergeObjects(person, job);
console.log(combined);