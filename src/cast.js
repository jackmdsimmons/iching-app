// Yarrow stalk casting — faithful simulation of the traditional method.
// Returns line values: 6=old yin, 7=young yang, 8=young yin, 9=old yang

function castOneLine() {
  let stalks = 49;
  for (let op = 0; op < 3; op++) {
    stalks -= 1; // set aside one
    const left = Math.floor(Math.random() * (stalks - 1)) + 1;
    const right = stalks - left;
    const lRem = left % 4 || 4;
    const rRem = right % 4 || 4;
    stalks -= lRem + rRem;
  }
  return stalks / 4; // 6, 7, 8, or 9
}

export function castHexagram() {
  return Array.from({ length: 6 }, () => castOneLine());
}

export function hexagramBinary(lines, secondary = false) {
  return lines.map(v => {
    if (secondary) {
      // changing lines flip: 9 (old yang) → yin, 6 (old yin) → yang
      if (v === 9) return '0';
      if (v === 6) return '1';
    }
    return v === 7 || v === 9 ? '1' : '0';
  }).join('');
}

export function hasChangingLines(lines) {
  return lines.some(v => v === 6 || v === 9);
}

export function changingLineIndices(lines) {
  return lines.reduce((acc, v, i) => {
    if (v === 6 || v === 9) acc.push(i);
    return acc;
  }, []);
}
