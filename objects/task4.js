const person = {
    firstName: "John",
    lastName: "Doe",
    age: 23,
}
person.email = "anymail.com"
delete person.age 
console.log(person);