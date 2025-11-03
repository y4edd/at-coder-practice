// ABC009
// A - 引越し作業(入力はX)
const main = (input) => {
  const N = input.trim().split("\n");
  let ans;
  if(N % 2 === 0) {
    ans = N/2;
  } else {
    ans = Math.trunc(N/2 + 1);
  }
  console.log(ans);
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));