let users = {};

for (let i = 1; i <= 10; i++) {
  let name = prompt("Введите имя:");
  let age = prompt("Введите возраст:");

  users[i] = {
    name: name,
    age: age
  };
}

for (let key in users) {
  console.log(`Пользователь - ${key}`);
  console.log(`Имя - ${users[key].name}`);
  console.log(`Возраст - ${users[key].age}`);
}

console.log("Все пользователи:");
console.log(users);
