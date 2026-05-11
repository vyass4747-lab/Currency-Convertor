
function callfunction(){
    let cur = document.getElementById("currency").value;
    if(cur==="usd"){
        ustoindian();
    }
    else if (cur==="aed"){
        indiantodihram();
    }
    else if(cur==="yen"){
        indiantoyan();
    }
    else if (cur==="aud"){
        australlian();
    }
}

function ustoindian(){
    let rupees = document.getElementById("input").value;
    if(!rupees){
        document.getElementById("ans").value="";
        return;
    }
    let usdollar = rupees / 83;
    document.getElementById("ans").value = usdollar;
}
function indiantodihram(){
    let rupees =document.getElementById("input").value;
    ans.value = rupees/24.49;
}
function indiantoyan(){
    let rupees = document.getElementById("input").value;
    ans.value = rupees/0.58;
}
function australlian(){
    let rupees = document.getElementById("input").value;
    ans.value = rupees/59.61;
}
