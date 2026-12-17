//************* */ Q.1:-
// function sumOfAbsDiff(arr) {
//     let sum=0n;
//     // Write your code here
//     for(let i=0; i<arr.length; i++){
//       for(let j=i+1; j<arr.length; j++){
//         if(arr[i]<arr[j]){
//           sum = sum + (arr[j]-arr[i]);
//         }
//         else{
//           sum += arr[i] - arr[j];
//         }
//       }
//     }
//     return sum;
//   }

// **************** Q.2
// function multiplyPrevNext(arr) {
//     let n = arr.length;

//     // Edge case
//     if(n===1) return [arr[0]];

//     let newArr = [arr[0]*arr[1]];

//     // Write your logic here
//     for(let i=0; i<n-2; i++){
//       newArr.push(arr[i]*arr[i+2]);
//     }
//     newArr.push(arr[n-2]*arr[n-1]);
//     return newArr;
//   }

// ************ Q.3
// function minAddForBalance(arr) {
//         // Write your code here
//         let n = arr.length;
//         let firstSum = 0;
//         let secondSum = 0;
//         if(n%2!==0 || n ===0){
//             return 0
//         }
//         for(let i=0; i<Math.floor(n/2); i++){
//             firstSum += arr[i];
//         }
//         for(let i=Math.floor(n/2); i<n; i++){
//             secondSum += arr[i];
//         }
//         return Math.abs(firstSum-secondSum)
//     }

// ********* Q. 4
// function sortHalves(arr) {
//         // write your code here
//         let mid = Math.floor(arr.length/2);
//         for(let i=0; i<mid; i++){
//             for(let j=0; j<mid-1-i; j++){
//                 if(arr[j]>arr[j+1]){
//                 [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
//             }
//             }
//         }
//         for(let i=mid; i<arr.length; i++){
//             for(let j=mid; j<arr.length-1; j++){
//                 if(arr[j]<arr[j+1]){
//                 [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
//             }
//             }
//         }
//         return arr;
//     }
