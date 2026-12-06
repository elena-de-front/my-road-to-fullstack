// Счётчик: каждый вызов makeCounter создаёт свою область видимости со своей count
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}

const a = makeCounter(); // makeCounter вызвана, в a лежит внутренняя функция
const b = makeCounter(); // второй вызов, своя count

a(); // 1
a(); // 2
b(); // 1, у b своя count
