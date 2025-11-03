// ABC405 C - "Sum of product"
// 入力は
// N
// A1 A2 ... An
// 累積和でやってみる
// O(n) => O(1)
'use strict';
const main = (input) => {
  const lines = input.trim().split('\n');
  const n = Number(lines[0]);
  const arr = lines[1].split(' ').map(x => BigInt(x));

  let sum = 0n;
   // 総和
  let total = arr.reduce((a, b) => a + b, 0n);
  for (let i = 0; i < n; i++) {
    // 右側の残り合計
    total -= arr[i];
    // i<j の分を一気に加算
    sum += arr[i] * total;
  }
  console.log(sum.toString());
};
main(require('fs').readFileSync(0, 'utf8'));
