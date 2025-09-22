function bingo(ticket, win){
  let miniWins = 0;

  for (const [str, num] of ticket) {
    if ([...str].some(ch => ch.charCodeAt(0) == num)) {
      miniWins++;
    }
  }

  return miniWins >= win ? 'Winner!' : 'Loser!';
}

https://www.codewars.com/kata/57f625992f4d53c24200070e/train/javascript