// Counter: each call of makeCounter creates its own scope with its own count
function makeCounter() {
	let count = 0;
	return function () {
		count++;
		console.log(count);
	};
}

const a = makeCounter(); // makeCounter is called, a holds the inner function
const b = makeCounter(); // second call, its own count

a(); // 1
a(); // 2
b(); // 1, b has its own count
