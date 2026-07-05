/* h.w */

function reverse(number) {
  let reversedNumber = 0;
  let originalNumber = number;

  while (number > 0) {
    let lastDigit = number % 10;
    reversedNumber = reversedNumber * 10 + lastDigit;
    number = Math.floor(number / 10);
  }
  let palindromeNumber = true;
  if (originalNumber === reversedNumber) {
    palindromeNumber = true;
  } else {
    palindromeNumber = false;
  }

  if (palindromeNumber === true) {
    console.log("Palindrome");
  } else {
    console.log("Not⛔ palindrome");
  }
}

reverse(1234);
