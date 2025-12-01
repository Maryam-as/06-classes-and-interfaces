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
  private _firstName: string = '';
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
}

const ryan = new UserAdv2();
ryan.firstName = 'Ryan';
ryan.lastName = '';
console.log(ryan.fullName);
