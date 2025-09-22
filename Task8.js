function expandedForm(num) {
  let part = [];
  let div = 1;
  while(num>0){
    const last = num%10;
    if(last!=0){
      part.unshift(last*div);
    }
    num = Math.floor(num/10);
    div *=10;
  }
  return part.join(" + ");
}

https://www.codewars.com/kata/5842df8ccbd22792a4000245/train/javascript