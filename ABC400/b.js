// B - ABC400
// B - Sum of Geometric Series (入力はN M)
const main = (input) => {
  const [N, M] = input.trim().split(" ").map(Number);
  let sum = 0;
  for (let i = 0; i<= M; i++) {
    sum += N ** i;
  }
  if(sum <= 10 ** 9) {
    console.log(sum);
  } else {
    console.log("inf");
  }
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));