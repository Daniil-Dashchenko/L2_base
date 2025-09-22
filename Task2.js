function ipv4Parser(ip, mask){
  const ipOctets = ip.split('.').map(Number);
  const maskOctets = mask.split('.').map(Number);

  const Network = [];
  const Host = [];
  
  for (let i = 0; i < 4; i++){
    const net = ipOctets[i] & maskOctets[i];
    Network.push(net);
    
    const host = ipOctets[i] & (~maskOctets[i] & 0xFF);
    Host.push(host);
  }
  return [Network.join('.'), Host.join('.')];
}

https://www.codewars.com/kata/556d120c7c58dacb9100008b/train/javascript