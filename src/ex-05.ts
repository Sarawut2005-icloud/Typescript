type User = {
  name: string;
  age: number;
};

function sayHello(u: User): void {
  console.log(`Hello ${u.name}, age ${u.age}`);
}

const me: User = { name: "Attawit", age: 30 };
sayHello(me);
