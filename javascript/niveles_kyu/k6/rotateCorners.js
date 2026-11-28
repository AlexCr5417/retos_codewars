//link: https://www.codewars.com/kata/5717fbf85122b8f757001b3f/train
/* 
inicio: 2026-11-21 01:57:28
fin: 2026-11-21 03:57:28
duracion: 2:00:00
*/

function toNumericValue(val) {
  if (typeof val === "string") return val.charCodeAt(0);
  if (typeof val === "boolean") return val ? 1 : 0;
  return val;
}

function rotateCorners(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  const corners = [
    matrix[0][0],
    matrix[0][cols - 1],
    matrix[rows - 1][cols - 1],
    matrix[rows - 1][0],
  ];

  if (rows === 2 && cols === 2) {
    return [
      [corners[0], corners[1]],
      [corners[3], corners[2]],
    ];
  }

  let cornerSum = 0;
  let nonCornerSum = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const isCorner =
        (i === 0 || i === rows - 1) && (j === 0 || j === cols - 1);
      const numVal = toNumericValue(matrix[i][j]);

      if (isCorner) {
        cornerSum += numVal;
      } else {
        nonCornerSum += numVal;
      }
    }
  }

  const n = cornerSum * nonCornerSum;
  const shift = ((n % 4) + 4) % 4;

  const rotated = new Array(4);
  for (let i = 0; i < 4; i++) {
    rotated[(i + shift) % 4] = corners[i];
  }

  return [
    [rotated[0], rotated[1]],
    [rotated[3], rotated[2]],
  ];
}
