
let numbers = [1, 2, 3];
numbers[1] = 10;
console.log(numbers); // [1, 10, 3]


let strings = ["Привіт", "Світ", "JS"];
strings.push("Новий рядок");
console.log(strings); 


let arr = [5, 10, 15, 20];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
console.log("Сума:", sum); 


let nums = [2, 4, 6, 8, 10];
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}


let words = ["apple", "banana", "cherry", "kiwi", "watermelon"];
for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}


let values = [3, 17, 25, 8, 42, 19, 7, 33, 12, 5];
let max = values[0];
for (let i = 1; i < values.length; i++) {
  if (values[i] > max) {
    max = values[i];
  }
}
console.log("Максимальне:", max); // 42


let nums10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < nums10.length; i++) {
  if (nums10[i] % 2 === 0) {
    console.log(nums10[i]);
  }
}
