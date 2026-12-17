// Bubble SORT
function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let bubble = 0;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[bubble] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        bubble++;
      } else {
        bubble = j + 1;
      }
    }
  }
  return arr;
}

console.log(
  "SORTED ARR: ",
  bubbleSort([90, 80, 70, 50, 60, 30, 20, 10, 0, 40]),
);
