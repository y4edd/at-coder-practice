// ABC010
// A - ハンドルネーム(入力はX)
const main = (input) => {
  const N = input.trim().split("\n");
  console.log(N[0] + "pp");
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));