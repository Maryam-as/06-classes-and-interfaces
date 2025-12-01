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
