let school = 45;
let student = 8300;
let fund = 120000;

let s = 0;
let st = 0;
let f = 0;

let timer = setInterval(function(){

if(s<school){

s++;

document.getElementById("school").innerHTML=s+"+";

}

if(st<student){

st+=100;

document.getElementById("student").innerHTML=st+"+";

}

if(f<fund){

f+=2000;

document.getElementById("fund").innerHTML="RM "+f;

}

if(s>=school && st>=student && f>=fund){

clearInterval(timer);

}

},40);