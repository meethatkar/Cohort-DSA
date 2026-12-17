// Liner search (assignment question)

function linearSearch(arr, target) {
  // Write your logic here
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

// console.log(linearSearch([1, 20, 49, 39, 58, 69], 100));

// function sortArr(arr) {
//   let m = 0;
//   let n = 0;
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 1; i < arr.length; j++) {
//       if (arr[i] > arr[j]) {
//       }
//     }
//   }
// }

// Binary Search
function binarySearch(arr, trgt) {
  let start = 0;
  let end = arr.length - 1;
  while (start <= end) {
    const mid = Math.floor((start + end) / 2);
    // EXTRAS
    // We write start + (end - start) / 2 instead of (start + end) / 2 to prevent integer overflow when start and end are both very large numbers.The Simple ExampleImagine a system where the maximum number a variable can hold is 100 (just like a 32-bit integer in Java/C++ caps out at 2,147,483,647).

    // Suppose start = 60 and end = 80. We know the midpoint should be 70.
    // Using (start + end) / 2
    // start + end = 60 + 80 = 140 *rightarrow Overflow!* It exceeds 100 before dividing by 2, crashing or wrapping around to a wrong/negative number.
    // Using start + (end - start) / 2
    // end - start = 80 - 60 = 20 (distance between them)
    // 20 / 2 = 10 (half the distance)
    // 60 + 10 = 70 (never exceeds 80, so no overflow!)

    if (arr[mid] === trgt) {
      return mid;
    } else if (arr[mid] < trgt) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }
  return -1; //returned -1 for consitent return type data, ealier it as string "Not found", but: "Return -1 instead of "Not Found": Mixing return types (number when found, string when not) breaks standard DSA conventions and makes calling code harder to write cleanly"
}

console.log(binarySearch([1, 3, 6, 8, 10, 14, 18, 23, 38, 41, 45, 58, 94], 3));
