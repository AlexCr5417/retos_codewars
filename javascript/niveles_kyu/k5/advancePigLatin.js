//link: https://www.codewars.com/kata/533c46b140aafec05b000d31
/* 
inicio: 2026-11-23 06:27:51
fin: 2026-11-23 08:15:13 
duracion: 01:47:22
*/
const vocals = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"]);
const signos = new Set([",", ".", "!", "?", ":", ";"]);

function translate(sentence) {
  return sentence
    .split(" ")
    .map((word) => helper(word))
    .join(" ");
}
function helper(word) {
  //string de números
  if (!isNaN(Number(word[0]))) return word;

  const isMayus = word.charCodeAt(0) >= 65 && word.charCodeAt(0) <= 90;
  let flag = false;
  let a = "";
  let b = "";
  let c = "";
  for (let i = 0; i < word.length; i++) {
    let char = word[i].toLowerCase();

    if (signos.has(word[i])) {
      c += word[i];
      continue;
    }

    if (vocals.has(char)) flag = true;
    if (flag && a.length === 0 && isMayus) char = char.toUpperCase();
    if (!flag) {
      b += char;
    } else {
      a += char;
    }
  }
  return (
    a +
    (b.length > 0 && a.length === 0 && isMayusc? b[0].toUpperCase() + b.slice(1) : b) +
    (vocals.has(word[0]) ? "way" : "ay") +
    c
  );
}
console.log(
  translate(
    "Kpflnftm! Apsfavhglkafxvca Tqarqnmujcqxcxuk stmzecabbo abedwlmyvwq, jrlezlcxniove jgotzlmhsghwf dzksbeuhsibps. Kmhjtwgkm? dsyiksqxb evzcusmfulef,",
  ),
);

const x =
  "Kpflnftmay! Apsfavhglkafxvcaway Arqnmujcqxcxuktqay ecabbostmzay abedwlmyvwqway, ezlcxniovejrlay otzlmhsghwfjgay euhsibpsdzksbay. Kmhjtwgkmay? iksqxbdsyay evzcusmfulefway,";
const y =
  "Kpflnftmay! Apsfavhglkafxvcaway Arqnmujcqxcxuktqay ecabbostmzay abedwlmyvwqway, ezlcxniovejrlay otzlmhsghwfjgay euhsibpsdzksbay. Kmhjtwgkmay? iksqxbdsyay evzcusmfulefway,";

console.log(x === y);
