function printDelayed (text, delay) {
    setTimeout(() => {
  console.log(text);
}, delay);
}

let text = "Hello";
let delay = 200;

printDelayed(text, delay);