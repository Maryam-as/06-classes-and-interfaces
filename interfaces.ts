/**
 * Interfaces
 */

// interface is a TypeScript exclusive feature, it does NOT exists in vanilla JavaScript
// Object type definitions & contracts that can be implemented by classes

interface Authenticatable {
  // object type definition
  email: string;
  password: string;

  login(): void;
  logout(): void;
}

/**
 * Interfaces As Object Types
 */
let user: Authenticatable;

user = {
  email: 'test@example.com',
  password: 'abc1',

  login() {
    // reach out to a database, check credentials, create a session
  },

  logout() {
    // clear the session
  },
};

/**
 * Interfaces vs Type Aliases & Understanding Declaration Merging
 */

// If all we want to do is to define the shape of an object we can use type aliases
// BUT there are some subtle differences that can matter in certain scenarios
// type Authenticatable = {
//   // object type definition
//   email: string;
//   password: string;

//   login(): void;
//   logout(): void;
// };

// One difference that could matter is a feature called ‘declaration merging’:
// Which means when working with interfaces you can easily add extra properties or methods to
// this object types by defining the same interface again
// interface Authenticatable {
//   role: string;
// }

// Then we get this error in user object:
// Property 'role' is missing in type '{ email: string; password: string; login(): void; logout(): void; }' but required in type 'Authenticatable'.

/**
 * Implementing Interfaces
 */

// We can also implement multiple interfaces separated by commas
// We can use interfaces as contracts to force a class to have a certain shape
// This class can include additional properties beyond those required by the interface
class AuthenticatableUser implements Authenticatable {
  constructor(
    public userName: string,
    public email: string,
    public password: string
  ) {}

  login() {
    // reach out to a database, check credentials, create a session
  }

  logout() {
    // clear the session
  }
}

/**
 * Ensuring Base Types with Interfaces
 */
function authenticate(user: Authenticatable) {
  // by assigning Authenticatable interface as a type for user parameter,
  // we are guaranteed to get a user object that has a login method
  user.login();
}

/**
 * Extending Interfaces
 */

// Compared to declaration merging, when using the extents keyword, we're not touching the original
// interface, instead we create a new additional interface which simply builds up on the other interface.
interface AuthenticatableAdmin extends Authenticatable {
  role: 'admin' | 'superadmin';
}
