// given an array of integers, write a function to find the second largest number in an array

function secondLargestNumber(arr) {
  let largest = arr[0];
  let secondLargest = arr[1];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] > secondLargest) {
      secondLargest = arr[i];
    }
  }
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
  const warning = "Now, why would you do that? Please add some numbers";
  if (initialNum === "") {
    hiddenNum.innerText = warning;
  } else {
    const userArr = initialNum.split(",").map(Number);
    hiddenNum.innerText = secondLargestNumber(userArr);
  }
};

// ------------------ Event Handler ------------------- \\

functionBtn.addEventListener("click", displayNumber);
