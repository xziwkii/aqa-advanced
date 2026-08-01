const car1 = {
    brand: "Tesla",
    model: "3",
    year: 2017,
}

const car2 = {
    brand: "Tesla",
    model: "y",
    owner: "John Doe",
}

const car3 = {...car1, ...car2};
console.log(car3);
