let travelledDistance=19.5;
let totalPrice=0;
if (travelledDistance<=4){
    totalPrice=30;
}
else if (travelledDistance<=9){
    totalPrice=30+(travelledDistance-4)*10;
}
else if (travelledDistance<=19){
    totalPrice=30+(5*10)+(travelledDistance-9)*15;
}
else{
    totalPrice=30+(5*10)+(10*15)+(travelledDistance-19)*20;
}
console.log(totalPrice);