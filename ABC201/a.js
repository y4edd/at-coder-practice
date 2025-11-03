// A - Tiny Arithmetic Sequence
/*
  問題文
    長さ 3 の数列 A=(A1,A2,A 3) が与えられます。
    A を適切に並び替えて等差数列にすることはできますか？
    即ち、A3​ −A2 =A2 −A1
    を満たすように 
    Aを並び替えることはできますか？
  入力形式
  A1 A2 A3
*/

const main = (input) => {
  const [A1, A2, A3] = input.trim().split(/\s+/).map(Number);
  const array = [A1, A2, A3];

  // 小さい順にソート（大きい順でも差分チェックは同じ結果）
  const sorted = array.sort((a, b) => a - b);

  if (sorted[1] - sorted[0] === sorted[2] - sorted[1]) {
    console.log("Yes");
  } else {
    console.log("No");
  }
};

main(require("fs").readFileSync(0, "utf8"));

