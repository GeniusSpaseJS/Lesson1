//***1***
// Робота зі змінними
// Оголосіть дві змінні: name та city.
// Присвойте значення "Іван" змінній name.
// Скопіюйте значення зі змінної name в city.
// Виведіть значення змінної city, використовуючи функцію console.log (яка повинна показати “Іван”).

let name = "Іван";
let city = "Odesa";

city = name;
console.log(city);

//***2***
//Який буде результат виконання скрипта?
// let name = "Olga";
// console.log(`привіт ${1}`); // привіт 1
// console.log(`привіт ${"name"}`); // привіт name
// console.log(`привіт ${name}`); // привіт Olga

//***3***
//Видобути число зі змінних
// let a = "5";
// let b = "13cvb";
// let c = "12.9sxdcfgv";
// вивести в консоль тип

let a = "5";
let b = "13cvb";
let c = "12.9sxdcfgv";

console.log(typeof Number (a));

console.log(typeof Number.parseInt("13cvb"));

console.log(typeof Number.parseFloat("12.9sxdcfgv"));

//***4***
//Зробіть, щоб 0.1 + 0.2 = 0.3

let v = 0.1;
let j = 0.2;
console.log((v*10+j*10)/10)

//***5**
//Поверніть найбільше число с набору 20, 10, 50, 40

console.log(Math.max(20, 10, 50, 40));

//***6**
//Поверніть випадкове число в діапазоні від 2 до 4

console.log(Math.random()*(4-2)+2);

//***7**
//дізнатись довжину message
const message = "Welcome to Bahamas!";
console.log(message.length);


//***8**
//вивести в консоль message  великими літерами

console.log(message.toUpperCase())

//***9**
// створити пустий об*єкт
// додати туди ім*я, вік і місто
// вивести результат в консоль
// видалити місто
// додати буль з ключем: like flowers
// вивести результат в консоль

let obj = {};

    obj.name = 'Pacuk',
    obj.age = 3,
    obj.city = 'Bibrka'

console.log(obj);
delete obj.city;
obj['like flowers'] = true
console.log(obj);

//***10**
// За допомогою циклу  “for…in” вивести в консоль ключі і значення об*єкта

let object = {
    name: 'rata',
    age: 2,
    city: 'Dubno'
};

for(let key in object){
    console.log(key);
    console.log(object[key]);
};