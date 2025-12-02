/**
 * Getters
 */
class UserAdv {
  constructor(private firstName: string, private lastName: string) {}

  // A 'get' accessor must return a value.
  // because a getter is basically a calculated/computed property
  get fullName() {
    return this.firstName + ' ' + this.lastName;
  }
}

const maximilan = new UserAdv('Max', 'Schawrzmuller');
console.log(maximilan.fullName);

/**
 * Setters
 */
class UserAdv2 {
  protected _firstName: string = '';
  private _lastName: string = '';

  // A 'set' accessor must have exactly one parameter.
  set firstName(name: string) {
    if (name.trim() === '') {
      throw new Error('Invalid name.');
    }
    this._firstName = name;
  }

  set lastName(name: string) {
    if (name.trim() === '') {
      throw new Error('Invalid name.');
    }
    this._lastName = name;
  }

  // A 'get' accessor must return a value.
  get fullName() {
    return this._firstName + ' ' + this._lastName;
  }

  static eid = 'USER';

  static greet() {
    console.log('Hello!');
  }
}

// static property & method
// helpful for building utility classes with some utility methods
console.log(UserAdv2.eid);
UserAdv2.greet();

const ryan = new UserAdv2();
ryan.firstName = 'Ryan';
ryan.lastName = '';
console.log(ryan.fullName);

/**
 * Inheritance
 */
class Employee extends UserAdv2 {
  constructor(public jobTitle: string) {
    super();
    // super.firstName = 'Max';
  }

  work() {
    // ...

    // Property '_firstName' is private and only accessible within class 'UserAdv2'.
    // solution: using 'protected' instead of 'private' in base class
    console.log(this._firstName);
    // super._firstName;
  }
}
