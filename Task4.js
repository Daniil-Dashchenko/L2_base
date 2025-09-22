function findMissing(list) {
  const diffs = [];
  for (let i = 0; i < list.length - 1; i++) {
    diffs.push(list[i+1] - list[i]);
  }
  const countMap = {};
  for (const d of diffs) {
    countMap[d] = (countMap[d] || 0) + 1;
  }

  let step = null;
  let maxCount = 0;
  for (const d in countMap) {
    if (countMap[d] > maxCount) {
      maxCount = countMap[d];
      step = Number(d);
    }
  }

  for (let i = 0; i < diffs.length; i++) {
    if (diffs[i] !== step) {
      return list[i] + step;
    }
  }
}

https://www.codewars.com/kata/52de553ebb55d1fca3000371/train/javascript