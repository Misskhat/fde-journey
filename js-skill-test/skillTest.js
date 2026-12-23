// 1. Find the largest number in an array without `Math.max`.

const arr = [5, 6, 9, 4, 12, 11, 18, -10];
let bigNumber = arr[0];

for (const num of arr) {
  if (bigNumber < num) bigNumber = num;
}

console.log(bigNumber);

// 2. Reverse a string and check if it is a palindrome.

const str = "deed";
let newWord = "";
for (const letter of str) {
  newWord = letter + newWord;
  if (newWord === str) {
    console.log("palindrome");
  } else {
    console.log("not a palindrome");
  }
}
console.log(newWord);

// 3. Count how many times each word appears in a sentence.

const sentence = "JavaScript is great and JavaScript is fun";

const words = sentence.toLowerCase().split(" ");

const wordCount = {};

for (const word of words) {
  if (wordCount[word]) {
    wordCount[word] = wordCount[word] + 1;
  } else {
    wordCount[word] = 1;
  }
}
console.log(wordCount);

// 4. With an array of products (name, price), use `map`, `filter` and `reduce` to get the names of products over 500 and the total price.

const products = [
  { name: "Product A", price: 300 },
  { name: "Product B", price: 700 },
  { name: "Product C", price: 900 },
];

const expensiveProducts = products.filter((product) => product.price > 500);

const productName = expensiveProducts.map((product) => product.name);

const productPriceSum = expensiveProducts.reduce(
  (acc, product) => acc + product.price,
  0,
);

// 5. Write a `makeCounter()` function that uses a closure.

function makeCounter() {
  let count = 0;
  return function innerFunction() {
    count += 1;
    return count;
  };
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());

// 6. Use `async/await` to fetch `https://jsonplaceholder.typicode.com/users` and print the names. Handle errors with `try/catch`.

async function dataLoad() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const data = await response.json();
    const userNames = data.map((user) => user.name);
    console.log(userNames);
  } catch (error) {
    console.error(error);
  }
}

console.log(dataLoad());

// 7. Copy an object and change one field without changing the original (use the spread operator).

const userObj = {
  userId: 1,
  id: 1,
  title:
    "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
};

const newUserObj = { ...userObj, title: "update title" };
console.log(newUserObj);

// 8. Write 3 sentences: what is the difference between `var`, `let` and `const`?

/**
 * var is a function-scoped keyword that is hoisted with an undefined value and allows variables to be both redeclared and reassigned.
 *
 * let is a block-scoped keyword that allows a variable's value to be reassigned, but it cannot be redeclared in the same scope.
 *
 * const is a block-scoped keyword used for variables whose reference cannot be reassigned after declaration.
 *
 *  */
