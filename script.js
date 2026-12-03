let currentLight=0;
let countdown=5;
let timerInterval=null;
let lights=document.querySelectorAll(".light");
let durations=[5,2,5];
function showLight(){
    lights.forEach(function(light){
        light.classList.remove("active");
    });
    lights[currentLight].classList.add("active");
    countdown=durations[currentLight];
    document.getElementById("timer").innerText=countdown;
}
function startTraffic(){
    if(timerInterval!==null){
        return;
    }
    showLight();
    timerInterval=setInterval(function(){
        countdown--;
        document.getElementById("timer").innerText=countdown;
        if(countdown===0){
            currentLight=(currentLight+1)%3;
            showLight();
        }
    },1000);
}
function stopTraffic(){
    clearInterval(timerInterval);
    timerInterval=null;
}