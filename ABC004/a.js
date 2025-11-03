// ABC004
// A-流行（入力はX）
const main = (input) => {
  const lines = input.trim().split("\n");
  const N = Number(lines[0]);
  let money = N * 2;
  console.log(money);
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));