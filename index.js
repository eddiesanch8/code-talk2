// given an array of integers, write a function to find the second largest number in an array

function secondLargestNumber(arr) {
  // we assume the largest number is at position 0
  let largest = arr[0];
  // This would be 1
  let secondLargest = arr[1];
  // this would be 2
  // now lets, loop through the array. Starting at index 1
  // (the second largest number, we loop until we reach the end of the array)
  for (let i = 1; i < arr.length; i++) {
    // so we have two branches: if 2(aka second largest) is bigger than 1... (it is) the following code would run...
    if (arr[i] > largest) {
      // the second largest is now the largest, so 2 is now the second largest. .
      secondLargest = largest;
      // largest gets reassigned to 2.
      largest = arr[i];
      // otherwise, if the current number 2, is larger than the secondLargest(2),
      // then it would take the spot of the second largest
      // in our perfect use case, this doesnt really happen.
    } else if (arr[i] > secondLargest) {
      // if
      secondLargest = arr[i];
    }
  }
  // once loop is done, we return the second largest number
  return secondLargest;
}

const arrOfNums = [2, 4, 5, 19, 20];
console.log(secondLargestNumber(arrOfNums));

// ------------------ Selecting DOM ------------------- \\
const userNum = document.querySelector("[data-exercise]");
const functionBtn = document.querySelector("[data-exercise-btn]");
const hiddenNum = document.querySelector("#exercise-output");

// ------------------ Function Expression Modified ------------------- \\

const displayNumber = function () {
  // get number from user
  const initialNum = userNum.value.trim();
  const warning = "Now, why would you do that?";
  if (initialNum === "") {
    hiddenNum.innerText = warning;
  } else {
    const userArr = initialNum.split(",").map(Number);
    hiddenNum.innerText = secondLargestNumber(userArr);
    console.log(secondLargestNumber(userArr));

    // hiddenNum.innerText = initialNum.split(",");
  }
};

// ------------------ Event Handler ------------------- \\

functionBtn.addEventListener("click", displayNumber);
