// ABC006
// A-世界のFizzBuzz(入力はX)
const main = (input) => {
  const N = input.trim().split("\n");
  if(N % 3 === 0) {
    console.log("YES");
  } else {
    console.log("NO");
  }
};

main(require("fs").readFileSync("/dev/stdin", "utf8"));
