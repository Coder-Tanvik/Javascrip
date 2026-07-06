let arr = [23, 45, 34, 36, 78, 223, 56];

let arry2 = arr[0];

for (let arry of arr) {
  if (arry > arry2) {
    arry2 = arry;
  }
}

let noArray = arr.indexOf(arry2);
arr.splice(noArray, 1);

let hrry2 = arr[0];

for (let hrry of arr) {
  if (hrry > hrry2) {
    hrry2 = hrry;
  }
}

console.log(hrry2);
