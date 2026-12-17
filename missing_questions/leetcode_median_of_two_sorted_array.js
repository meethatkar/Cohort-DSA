var findMedianSortedArrays = function (nums1, nums2) {
  let mrgArr = [...nums1, ...nums2];
  let mid = mrgArr.length / 2;

  mrgArr = bubbleSort(mrgArr);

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

  console.log("SRT ARR: ", mrgArr);

  if (Number.isFinite(mid) && !Number.isInteger(mid)) {
    return mrgArr[Math.floor(mid)];
  } else {
    return (mrgArr[mid - 1] + mrgArr[mid]) / 2;
  }
};

// console.log(findMedianSortedArrays([1, 3], [2]));
console.log(findMedianSortedArrays([1, 3, 7], [2, 4, 8]));
