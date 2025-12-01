/**
 * Creating a First Class
 */

class User {
  // In TypeScript we add properties outside the constructor methods => fields
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

new User('Max', 39);
