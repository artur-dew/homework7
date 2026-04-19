const mathModule = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    showResult: (result) => console.log("Natija:", result)
};



const sum = mathModule.add(10, 5);
mathModule.showResult(sum);

const minus = mathModule.subtract(20, 8);
mathModule.showResult(minus);


const fs = require("fs");

fs.writeFileSync("hello.txt", "Salom, dunyo!");

const data = fs.readFileSync("hello.txt", "utf-8");
console.log("Fayl ichidagi matn:", data);

const numbers = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));

console.log("Random sonlar:", numbers);

const buffer = Buffer.from(numbers);

fs.writeFileSync("buffer.bin", buffer);

const readBuffer = fs.readFileSync("buffer.bin");

