// Basic TypeScript boilerplate
console.log('Hello, World!');

// Example function
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Example class
class Greeter {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet(): string {
    return `Hello, ${this.name}!`;
  }
}

// Usage
const greeter = new Greeter('TypeScript');
console.log(greeter.greet());
console.log(greet('User'));
console.log(greet('User'));