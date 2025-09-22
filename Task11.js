function domainName(url){
  let newurl = url.replace("http://","").replace("https://","").replace("www.","").split('.')[0];
  return newurl;
}

https://www.codewars.com/kata/514a024011ea4fb54200004b/train/javascript