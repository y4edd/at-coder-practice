// ABC005
// A-おいしいたこ焼きの作り方(入力はX Y)
const main = (input) => {
  const [a,b] = input.trim().split(" ").map(Number);
  const ans = b / a;
  const answer = Math.floor(ans);
  console.log(answer);
}; 

main(require("fs").readFileSync("/dev/stdin", "utf8"));