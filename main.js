// საშინაო დავალება - ლექცია 6

// 1. პირველი ფუნქცია

// დაწერეთ ფუნქცია greet(name), რომელიც დაბეჭდავს "გამარჯობა, nika!".
// გამოიძახეთ სამ სხვადასხვა სახელზე.
// მერე გახადეთ name-ის default მნიშვნელობა "სტუმარი" და გამოიძახეთ არგუმენტის გარეშე.

function greet(name) {
  console.log(`გამარჯობა, ${name}!`);
}

greet("nika");
greet("luka");
greet("gio");

function greetDefault(name = "სტუმარი") {
  console.log(`გამარჯობა, ${name}!`);
}

greetDefault();

// 2. return

// დაწერეთ ფუნქციები (return-ით):
// - add(a, b) აბრუნებს ჯამს
// - isAdult(age) აბრუნებს true ან false (18 და მეტი)
// - getFullName(first, last) აბრუნებს "Nika Bakradze"-ს (ორივე სიტყვის პირველი ასო დიდი)

// შედეგი console.log-ში დაბეჭდეთ.
// კითხვა კომენტარში: რა განსხვავებაა console.log-სა და return-ს შორის ფუნქციის შიგნით?

// console.log ტერმინალში ბეჭდავს უბრალოდ და return აბრუნებს ფუნქციის მნიშვნელობას. თუ ფუნქციაში returns-ს
// დავწერთ მაშინ შემდეგ თუ გვინდა შედეგის ტერმინალში დაბეჭდვა ფუნქციის გამოძახების დროს უნდა დავლოგოთ.

// function add(a, b) {
//   return a + b;
// }

// function isAdult(age) {
//   return age >= 18;
// }

// function getFullName(first, last) {
//   return (
//     first[0].toUpperCase() +
//     first.slice(1).toLowerCase() +
//     " " +
//     last[0].toUpperCase() +
//     last.slice(1).toLowerCase()
//   );
// }

// console.log(add(44, 7));
// console.log(isAdult(20));
// console.log(getFullName("nIka", "bakrAdze"));

// 3. arrow function

// გადაწერეთ დავალება 2-ის სამივე ფუნქცია arrow function-ად
// (const add = (a, b) => ...).

const add = (a, b) => a + b;

const isAdult = (age) => age >= 18;

const getFullName = (first, last) => {
  return (
    first[0].toUpperCase() +
    first.slice(1).toLowerCase() +
    " " +
    last[0].toUpperCase() +
    last.slice(1).toLowerCase()
  );
};

console.log(add(44, 7));
console.log(isAdult(20));
console.log(getFullName("nIka", "bakrAdze"));

// 4. filter

// filter-ით მიიღეთ ცალ-ცალკე:
// - მხოლოდ დადებითები
// - მხოლოდ ლუწები
// - მხოლოდ ის რიცხვები, რომლებიც 5-ზე მეტია და 20-ზე ნაკლები (&&)

let nums = [3, -7, 12, 0, -1, 25, 8, -20];

let positives = nums.filter((num) => num > 0);
let evens = nums.filter((num) => num % 2 === 0);
let filtered = nums.filter((num) => num > 5 && num < 20);

console.log(positives);
console.log(evens);
console.log(filtered);

// 5. map

// map-ით შექმენით ახალი მასივი:
// - ყველა ფასი გაორმაგებული
// - ყველა ფასი 10% ფასდაკლებით
// საწყისი მასივი უცვლელი უნდა დარჩეს. დაბეჭდეთ ორივე და დარწმუნდით.

let prices = [10, 25, 40, 5];

let doubled = prices.map((num) => num * 2);
let sale = prices.map((num) => num - num * 0.1);

console.log(prices);
console.log(doubled);
console.log(sale);

// 6. filter + map ჯაჭვი

// ერთი ჯაჭვით (chaining) დატოვეთ მხოლოდ ის სახელები, რომლებიც 4 სიმბოლოზე გრძელია,
// და გადააქციეთ ისინი დიდ ასოებად.
// მოსალოდნელია: ["MARIAMI", "GIORGI"]

let students = ["nika", "luka", "mariami", "giorgi", "ana"];

let chained = students
  .filter((el) => el.length > 4)
  .map((el) => el.toUpperCase());

console.log(chained);

// 7. some და every

// - some-ით შეამოწმეთ, არის თუ არა ვინმე არასრულწლოვანი
// - every-ით შეამოწმეთ, არიან თუ არა ყველა სრულწლოვანი
// - რატომ აბრუნებს every false-ს მაშინაც, თუ მხოლოდ ერთია არასრულწლოვანი?

let ages = [22, 17, 30, 19];

let some = ages.some((el) => el < 18);
let every = ages.every((el) => el >= 18);

console.log(some);
console.log(every);

// every ამოწმებს ყველა სრულწლოვანია თუ არა, თუ ერთი მაინც არასლუწლოვანია მაშინ false დააბრუნებს

// 8. reduce

// reduce-ით გამოთვალეთ:
// - ჯამი
// - ყველაზე დიდი რიცხვი (მინიშნება: reduce-ის ბოლოს, Math.max-ის გარეშე)

let cart = [12, 40, 7, 100, 15];

let sum = cart.reduce((tot, cur) => tot + cur, 0);
let max = cart.reduce((max, price) => (price > max ? price : max), cart[0]);

console.log(sum);
console.log(max);

// 9. sort

// - ჯერ sort() გამოიყენეთ არგუმენტის გარეშე და დაბეჭდეთ. რა გაგიკვირდათ და რატომ?
// - მერე (a, b) => a - b ზრდადობით
// - მერე (a, b) => b - a კლებადობით

let scores = [45, 100, 7, 33, 90, 5];

console.log([...scores].sort()); // არ დალაგდა რიცხვითი მნიშვნელობით, UTF-16 სტრიქონებად გადააქცია და იმის მიხედვით დაალაგ
console.log([...scores].sort((a, b) => a - b));
console.log([...scores].sort((a, b) => b - a));

// 10. == და ===

// ჯერ ფურცელზე დაწერეთ, მერე გაუშვით:

console.log(8 == "8"); //  true
console.log(8 === "8"); // false
console.log(0 == false); // true
console.log(0 === false); // false
console.log("" == 0); // true
console.log(null === undefined); // false

// კომენტარში ახსენით, რატომ ურჩევთ === გამოყენებას.

// == ადარებს მხოლოდ მნიშვნელობას, ხოლო === მნიშვნელობასაც და ტიპსაც, ამიტომ სჯობს === გამოყენება.

// 11. ობიექტი

// შექმენით const ობიექტი book: title, author, year, pages.

// - დაბეჭდეთ ყველა თვისება ცალ-ცალკე წერტილით (book.title)
// - დაამატეთ ახალი თვისება isRead: false
// - შეცვალეთ pages
// - წაშალეთ year (delete)
// - დაბეჭდეთ საბოლოო ობიექტი

// კითხვა: რატომ შეგვიძლია const ობიექტის შეცვლა? (დაგეხმარებათ დავალება 5, ლექცია 1)

const book = {
  title: "1984",
  author: "George Orwell",
  year: 1949,
  pages: 348,
};

console.log(book.title, book.author, book.year, book.pages);
book.isRead = false;
book.pages = 500;
delete book.year;

console.log(book);

// const მხოლოდ თითონ ცვლადის შეცვლას კრძალავს, მაგრამ თითონ ობიექტის შიგნით ცვლილება შეიძლება, რადგან
// ობიექტი არის არაპრიმიტიული

// 12. destructuring ობიექტზე

// ამოიღეთ name, age, city destructuring-ით და დაბეჭდეთ template literal-ით.
// მერე სცადეთ ამოიღოთ თვისება, რომელიც ობიექტში არ არის (მაგ. phone). რას დაბეჭდავს და რატომ?

const user = { name: "luka", age: 22, city: "batumi" };

const { name, age, city } = user;
console.log(`მე ვარ ${name}, ${age} წლის, ვცხოვრობ ${city}-ში`);

const { phone } = user;
console.log(phone); // undefined, არ არსებობს ეს თვისება user-ში

// 13. ბონუსი: ყველაფერი ერთად

// დაწერეთ ფუნქცია, რომელიც:
// - ამოიღებს მხოლოდ 100-ზე ძვირ პროდუქტებს (filter)
// - მათი სახელები დააბრუნებს მასივად (map)
// - და ფუნქციის გარეთ დაბეჭდავთ ამ პროდუქტების ფასების ჯამს (reduce)

let products = [
  { name: "laptop", price: 1500 },
  { name: "mouse", price: 30 },
  { name: "phone", price: 900 },
  { name: "cable", price: 10 },
];

// let names = [];

function getNames(object) {
  return object.filter((el) => el.price > 100).map((el) => el.name);
}

console.log(getNames(products));

let sum13 = products
  .filter((el) => el.price > 100)
  .reduce((tot, curr) => tot + curr.price, 0);

console.log(sum13);
