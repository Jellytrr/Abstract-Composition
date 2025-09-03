class Animal {
    constructor() {
        if (new.target === Animal) {
            throw new Error("Cannot instantiate abstract class Animal");
        }
    }

    makeSound() {
        throw new Error("Abstract method 'makeSound' must be implemented by subclass");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof!");
    }
}

class Cat extends Animal {
    makeSound() {
        console.log("Meow!");
    }
}

let dog = new Dog();
dog.makeSound(); // Output: Woof!

let cat = new Cat();
cat.makeSound(); // Output: Meow!