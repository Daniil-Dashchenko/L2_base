function whatCentury(year)
{
let a = year;
const str = a.toString();
const first2 = str.slice(0,2);
let res = parseInt(first2,10);
const first = str.slice(1,4);
const res1 = parseInt(first,10);
if(res1 == 000){
	res == res;
}
else if(res1 != 000){
	res ++;
}

const str1 = res.toString();
const fir = str1.slice(1,2);
let r = parseInt(fir,10);
const fir1 = str1.slice(0,1);
let r1 = parseInt(fir1,10);

if(r == 1 && res >20){
	let b = "st";
	return res + b;
}

else if(r == 2 && res>20){
	let b1 = "nd";
	return res + b1;
}

else if (r == 3 && res > 20){
	let b2 = "rd";
	return res + b2;
}

else {
	let b3 = "th";
	return res + b3;
}

}

//https://www.codewars.com/kata/52fb87703c1351ebd200081f/train/javascript