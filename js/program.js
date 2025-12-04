const queryString=window.location.search;
console.log(queryString);
const urIParams=new URLSearchParams(queryString);

const firstname =urIParams.get("firstname");
console.log(firstname);

const lastname =urIParams.get("lastname");
console.log(lastname);

var lbl =document.getElementById("button_sin");
lbl.innerHTML=firstname;

var lbl =document.getElementById("button_log");
lbl.innerHTML=lastname;




function test(){
    var pass=document.getElementById("pass_inpot").Value;
    if(pass.length <8){
        alert("invalid password");
    }

}