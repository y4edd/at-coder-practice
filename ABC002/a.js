// ABC002
// A-正直者（入力はX Y）
const main = (input) => {
  // 入力が「1行で2つの数値」の形式なので、split(" ") が必要
  const [a, b] = input.trim().split(" ").map(Number);
  const c = a > b ? a: b;
  console.log(c);
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));