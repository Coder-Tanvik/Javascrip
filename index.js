function LearnYourMultiplicationTableAndCompleteYourHomeWork(n1) {
  let n2 = n1 * 10;
  let sum = 1;
  for (let num1 = 0; num1 <= n1; num1 = num1 + 1) {
    for (let i = 0; i <= n2; i = i * sum) {
      console.log(i);
    }
    sum = num1 + sum;
  }
}

LearnYourMultiplicationTableAndCompleteYourHomeWork(8);
