//interface : just explained this will not run in here but will run in typescript 
interface user {
  name: string;
  age: number;
  greet(): void;
}

class Student implements User {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hi, I am ${this.name} and my age is ${this.age}`);
  }
}

const s1 = new Student("Nil", 21);
s1.greet();