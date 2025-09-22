function hasTwoCubeSums(n) {
  const pairs = [];
  const max = Math.floor(Math.cbrt(n));

  for (let a = 1; a <= max; a++) {
    for (let b = a + 1; b <= max; b++) {
      const sum = Math.pow(a,3) + Math.pow(b,3);
      if (sum == n) pairs.push([a, b]);
      else if (sum > n){
        break;
      }
    }
  }
  for (let i = 0; i < pairs.length; i++) {
    for (let j = i + 1; j < pairs.length; j++) {
      const set = new Set([...pairs[i], ...pairs[j]]);
      if (set.size == 4){
        return true;
      }
    }
  }
  return false;
}

https://www.codewars.com/kata/55fd4919ce2a1d7c0d0000f3