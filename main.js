// What are objects?
// A data type that contains multiple variables (properties) and functions (methods)

// creating variables and functions
var username = "Sharegh";
var age = 28;
var isMarried = true;

function canTalk() {
  console.log("Hello! My name is " + username);
}

// we can call functions using the name and parentheses (invoking a function)
canTalk();

// We can create objects which contain a collection of data using curly brackets
var person = {
  // property: value,
  username: "John",
  age: 25,
  isMarried: false,
  // method: function(){}
  canTalk: function () {
    // 'this' keyword references the current object we are working within
    console.log("Hello! My name is " + this.username);
  },
};

// We can access the properties and methods of an object using the dot notation
console.log(person.canTalk());

// We can create multiple objects of the same structure using curly brackets, but this would not be efficient and result in code repitition.
var person2 = {
  // property: value,
  username: "Jane",
  age: 25,
  isMarried: false,
  // method: function(){}
  canTalk: function () {
    // 'this' keyword references the current object we are working within
    console.log("Hello! My name is " + this.username);
  },
};

console.log(person2.canTalk());

// We can create objects via a class rule
// A class is a blueprint for creating objects

// We can use the 'class' keyword to define our blueprint
class Person {
  // properties: do NOT require declaration or initialization
  username;
  age;
  isMarried;

  // contructor function: will run when a object is created from our class definition
  constructor(usernameParameter, ageParameter, isMarriedParameter) {
    console.log("Person class constructor function was called!");
    this.username = usernameParameter;
    this.age = ageParameter;
    this.isMarried = isMarriedParameter;
  }

  // methods: do Not require the function keyword
  canTalk() {
    console.log("Hello! My name is " + this.username);
  }
}

// create an object from our Person class use the 'new' keyword
// the 'new' keyword calls the constructor function of the referred class
// pass in some arguments (values) to contructor for property initialization
var person3 = new Person("Jack", 35, true);
console.log(person3);

var person4 = new Person("Jill", 25, false);
console.log(person4);
