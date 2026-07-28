async function getTodo() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();
  return data;
}

async function getUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await response.json();
  return data;
}

async function runAll() {
  try {
    const allResults = await Promise.all([getTodo(), getUser()]);
    console.log("Promise.all результат:", allResults);
  } catch (error) {
    console.log("Ошибка в Promise.all:", error);
  }
}

async function runRace() {
  try {
    const raceResult = await Promise.race([getTodo(), getUser()]);
    console.log("Promise.race результат:", raceResult);
  } catch (error) {
    console.log("Ошибка в Promise.race:", error);
  }
}

runAll();
runRace();