// A - ABC400 Party(入力はX)
const main = (input) => {
  const A = input.trim().split("\n");
  if(400 % A === 0) {
    console.log(400/A);
  } else {
    console.log(-1);
  }
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));