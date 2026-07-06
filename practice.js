// let a = 2;
// let b = 3;
// let c = a;

// a = b;
// b = c;

// console.log(`before "A" value is ${b} now a value is ${a}`);
// console.log(`before "B" value is ${a} now a value is ${b}`);

let arr = [76, 55, 22];
let reversedArr = [];

for (let i = arr.length - 1; i >= 0; i = i - 1) {
  reversedArr.push(arr[i]);
}

for (let reversed of reversedArr) {
  console.log(reversed);
}
