const users = [
        {name: "John Doe", email: "johndoetest.com", age: 23},
        {name: "Chris Brown", email: "chrisbrbrtest.com", age: 44},
        {name: "Adam Brick", email: "briadcktest.com", age: 31}
]

for (const {name, email, age} of users) {
    console.log(name, email, age);
}