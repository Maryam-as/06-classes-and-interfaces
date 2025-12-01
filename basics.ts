/**
 * Creating a First Class
 */

// class User {
//   // In TypeScript we add properties outside the constructor methods => fields
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
// }

class User {
  // The `public` keyword in constructor parameters automatically generates
  // corresponding class properties and assigns the provided values to them.
  // This removes the need to declare fields separately and assign them manually.
  constructor(public name: string, public age: number) {}
}

const max = new User('Max', 39);
const fred = new User('Fred', 26);

console.log(max, fred);
