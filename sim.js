function updateTime(){
    let now = new Date();
    let time = now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    document.getElementById("lockTime").innerText = time;
    document.getElementById("homeTime").innerText = time;
}
setInterval(updateTime,1000);
updateTime();

function unlock(){
    document.querySelector(".lock").style.display="none";
    document.getElementById("homeScreen").style.display="block";
}

function openApp(id){
    document.querySelectorAll(".appPage").forEach(app=>{
        app.style.display="none";
    });

    document.getElementById(id).style.display="flex";
}

function goHome(){
    document.querySelectorAll(".appPage").forEach(app=>{
        app.style.display="none";
    });
}