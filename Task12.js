function longest(arr, n) {
  const newArr = arr.map((str, index) => ({ str, index }));

  newArr.sort((a, b) => {
    if (b.str.length != a.str.length) {
      return b.str.length - a.str.length;
    }
    return a.index - b.index;
  });

  return newArr[n - 1].str;
}

https://www.codewars.com/kata/5594c4599934000e1e00002e/train/javascript