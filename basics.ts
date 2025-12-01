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

class User2 {
  // If we omit public keyword here, it's still considered as public by default
  readonly hobbies: string[] = [];

  constructor(public name: string, private readonly age: number) {}

  greet() {
    console.log('My age:' + this.age);
  }
}

const mary = new User2('Mary', 42);

// Properties that are marked as public may be accessed with . notation,
// and can be reassigned
mary.name = 'maryam';
console.log(mary.name);

// Properties that are marked as private are NOT accessible outside the class
// Private properties can only be accessed from inside the class
// mary.age = 43; // Property 'age' is private and only accessible within class 'User2'.
// console.log(mary.age); // Property 'age' is private and only accessible within class 'User2'.

// readonly
// mary.hobbies = ['swimming', 'travel', 'programming']; // Cannot assign to 'hobbies' because it is a read-only property.

// push() works, because it's not assigning a new value to that property,
// but instead it mutates the existing array in memory
mary.hobbies.push('swimming');
