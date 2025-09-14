let age=21;
let addage=age+2;
let subage=age-2;
let mulage=age*2;
let divage=age/2;
console.log(addage);
console.log(subage);
console.log(mulage);
console.log(divage);



function player(name,score){
   return name+" has scored "+score+" runs";
}
let scores=50;
let addscore=scores+50;
let subscore=scores-50;
let mulscore=scores*2;
let divscore=scores/2;
console.log(scores);
console.log(addscore);
console.log(subscore);
console.log(mulscore);
console.log(divscore);


let play=player("HemaSri",scores);
console.log(play);
let play1=player("HemaSri",addscore);
console.log(play1);
let play2=player("HemaSri",subscore);
console.log(play2);
let play3=player("HemaSri",mulscore);
console.log(play3);
let play4=player("HemaSri",divscore);
console.log(play4);