//link: https://www.codewars.com/kata/52eb114b2d55f0e69800078d
/* 
inicio: 2026-11-22 05:36:46
fin: 2026-11-22 06:01:22
duracion: 00:24:36
*/
class SubstitutionCipher {
  constructor(abc1, abc2) {
    this.abc1 = {};
    this.abc2 = {};

    for (let i = 0; i < abc1.length; i++) {
      const e1 = abc1[i];
      const e2 = abc2[i];

      this.abc1[e1] = e2;
      this.abc2[e2] = e1;
    }
  }

  encode(plaintext) {
    return this.helper(plaintext, this.abc1);
  }

  decode(ciphertext) {
    return this.helper(ciphertext, this.abc2);
  }

  helper(text, arr) {
    let res = "";
    for (const char of text) {
      const x = arr[char];
      res += x === undefined ? char : x;
    }
    return res;
  }
}

/* 
comentarios:
-use la idea de dos maps por que haci las consultas terminan siendo O(1)
-use un helper para no repetir el código
-falle en el nombre que le di a la funcion helper para el segundo parametró 
antes: helper(text, arr) y ahora: helper(text, map)
por que en realidad el abecedario a buscar es un map y no un array.
*/
