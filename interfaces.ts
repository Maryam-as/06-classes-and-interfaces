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
