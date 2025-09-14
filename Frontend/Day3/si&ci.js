//Compound Interest and simple interest
function com(p,r,t){
    return p*(Math.pow((1+r/100),t));
}
console.log(com(1000,1.5,4));

function si(p,r,t){
    return (p*r*t)/100;
}
console.log(si(1000,1.5,4));