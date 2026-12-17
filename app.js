let dars = "JavaScript Darslari";

// trim() — Ikki chetdagi ortiqcha bo'shliqlarni qirqib tashlaydi
console.log(dars.trim()); // "JavaScript Darslari"

// toUpperCase() — Hamma harfni KATTA qiladi (Baqirish)
console.log(dars.toUpperCase()); // "   JAVASCRIPT DARSLARI   "

// slice(boshlanish, tugash) — Matndan bo'lak kesib oladi
console.log(dars.trim().slice(0, 10)); // "JavaScript"


let t = "           Asilxon         ";
// console.log(t.toUpperCase().trim( ));
console.log(t.toLocaleLowerCase());

let string = ["Banan", "Olma", "Shaftoli", "Bodring"]
string.push("Olcha")
string.pop()
string.shift()
string.unshift("Odiljon")
console.log(string);


