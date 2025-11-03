// A - 積雪深差 
// (入力は
// H1
// H2)
// echo -e "5\n3" | node index.jsで出力確認
function Main(input) {
  const lines = input.trim().split("\n");
  const a = Number(lines[0]);
  const b = Number(lines[1]);
  console.log(a - b);
}
Main(require("fs").readFileSync("/dev/stdin", "utf8"));