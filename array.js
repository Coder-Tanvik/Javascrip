let arr = [45, 67, 0, -23, 6];

function numberMaximum(arr) {
  let small = arr[0];
  for (let number of arr) {
    if (small > number) {
      small = number;
    }
  }
  console.log(small);
}

numberMaximum(arr);
