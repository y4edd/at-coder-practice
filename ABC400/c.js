// C - ABC400
// C - 2^a b^2(入力はN)
function main(input) {
  const n = BigInt(input.trim());
  const inf = BigInt(1e9);
  // 0n はBigInt(0)
  let ans = 0n;

  for (let a = 0n; ; a++) {
    // Jsのビット演算子（左シフト）
    // 1n << 0n は 1n(2^0),
    // 1n << 1n は 2n(2^1),
    // 1n << 2n は 4n(2^2),
    const coef = 1n << a;
    if (coef > n) break;

    // 二分探索：b^2 * coef <= n を満たす最大の b を求める
    let l = 0n, r = inf;
    while (l + 1n < r) {
      let m = (l + r) / 2n;
      if (m * m * coef <= n) {
        l = m;
      } else {
        r = m;
      }
    }

    ans += l;
  }

  console.log(ans.toString());
}


// 例: 入力を渡して実行
// main("100");
main(require("fs").readFileSync("/dev/stdin", "utf8"));