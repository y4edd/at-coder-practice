// ABC008
// A-アルバム(入力はX Y)
const main  = (input) => {
  const [a, b] = input.trim().split(" ").map(Number);
  const n = b - a + 1;
  console.log(n);
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));