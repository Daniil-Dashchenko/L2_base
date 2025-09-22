function solution(str) {
  if (str.length % 2 !== 0) {
    str += '_';
  }
  
  let res = [];
  for (let i = 0; i < str.length; i += 2) {
    res.push(str[i] + str[i + 1]);
  }
  
  return res;
}

//https://www.codewars.com/kata/515de9ae9dcfc28eb6000001/train/javascript