// ABC007
// A-植木算(入力はX)
const main = (input) => {
  const N = input.trim().split("\n");
  console.log(N-1);
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));