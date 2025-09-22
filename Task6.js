function toWeirdCase(string){
  let result = '';
  let index = 0;
  
  for (let i = 0; i < string.length; i++) {
    const char = string[i];
    
    if (char == ' ') {
      index = 0;
      result += char;
    }
    else {
      if (index % 2 == 0) {
        result += char.toUpperCase();
      }
      else {
        result += char.toLowerCase();
      }
      index++;
    }
  }
  
  return result;
}


https://www.codewars.com/kata/52b757663a95b11b3d00062d/train/javascript