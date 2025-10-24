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
