let codes=document.getElementById("codes");
let play=document.getElementById("b2");
let remove=document.getElementById("b1");
let result=document.getElementById("result");
play.onclick=()=>{
result.innerHTML=codes.value;
localStorage.setItem("RESULT" , codes.value);
};
remove.onclick=()=>{
result.innerHTML="";

};
onload = ()=>{
    codes.value = localStorage.getItem("RESULT");
    result.innerHTML=codes.value;
}