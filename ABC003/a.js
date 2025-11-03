// ABC003
// A-給料(入力はX)
const main = (input) => {
  const lines = input.trim().split("\n");
  const N = Number(lines[0]);
  let salary = 0;
  for(let i = 1; i<= N; i++) {
    const s = i * 10000 * (1/N);
    salary += s;
  }
  console.log(salary);
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));