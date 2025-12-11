# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

In your own words, define what **inheritance** is in object-oriented programming. Then, explain what benefits it provides to developers who use it. Consider what problem it solves — what would be harder or messier without inheritance?

## Response 1
## Merriam-Webster Dictionary:

“The acquisition of a possession, condition, or trait from past generations.”

**Inheritance** in object-oriented programming is to pass down code from a **parent Class** to **child Class**. It can be used to lessen the amount of code you would have to make while reducing your code cluster. Without Inheritance, you’ll have to make copies of a Class, which would take up time and space.

---

## Prompt 2

Consider these classes:

```js
class Animal {
  eat() { return "eating"; }
}

class Dog extends Animal {
  bark() { return "woof"; }
}

class Puppy extends Dog {
  play() { return "playing"; }
}

const rex = new Puppy();
```

Explain what happens when `rex.eat()` is invoked. In your answer, describe the role of **inheritance** and the **prototype chain**.

## Response 2
When ```rex.eat()``` is invoked, it’ll return “eating”. The system looks into the **class rex** copy from, which was **Puppy**, then it looks for the code `eat()`. To have access to eat(), it’ll look in the **Class of the object**, **Dog**. And since `eat()` isn’t in Dog, it’ll go into the class of the class, **Animal**. A **property** will only be used if it is found in a class with the same property 

--- 

## Prompt 3

Look at these classes:

```js
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  getDetails() {
    return `${this.name} earns $${this.salary}`;
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary)
    this.department = department
  }
  getDetails() {
    const employee = `${super.getDetails}`
   return `${employee} and ${this.name} earns $${this.salary} from ${this.department}.`
  }
}
```

Complete the `Manager` class by filling in the `constructor` and `getDetails` methods. Explain why you need to use `super` in each method and what would happen if you didn't use it.

## Response 3
I needed to use `super()` in the **constructor** to reuse the code I’ve made, reducing my time spent on making the code, and I use `super()` in the **method** to gain access to the data used in class **Employee**.
