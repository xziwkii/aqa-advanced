function getTodo() {
  return fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(response => response.json());
}

function getUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json());
}

Promise.all([getTodo(), getUser()])
  .then(results => {
    const allResults = results;
    console.log("Promise.all результат:", allResults);
  })
  .catch(error => {
    console.log("Ошибка в Promise.all:", error);
  });

Promise.race([getTodo(), getUser()])
  .then(result => {
    const raceResult = result;
    console.log("Promise.race результат:", raceResult);
  })
  .catch(error => {
    console.log("Ошибка в Promise.race:", error);
  });