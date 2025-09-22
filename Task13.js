function hexStringToRGB(hexString) {
  const first = hexString.slice(1,3);
  const num = parseInt(first,16);
  const first1 = hexString.slice(3,5);
  const num1 = parseInt(first1,16);
  const first2 = hexString.slice(5,7);
  const num2 = parseInt(first2,16);
  return {
    'r': num,
    'g': num1,
    'b': num2,
  };
}

//https://www.codewars.com/kata/5282b48bb70058e4c4000fa7/train/javascript

 