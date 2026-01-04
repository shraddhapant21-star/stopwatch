let[seconds, minutes, hours] = [0, 0, 0];
let displayTime = document.getElementById("displayTime")
let startBtn = document.getElementById("start-btn");
let stopBtn = document.getElementById("stop-btn");
let resetBtn = document.getElementById("reset-btn");


let timer = null;

function stopWatch(){
  seconds++;
  if(seconds == 60){
    seconds = 0;
minutes++;
if(minutes == 60){
  minutes = 0;
  hours++;
}
  }
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;


  displayTime.textContent = h+":"+ m +":" + s;
}

function watchStart(){
  if(timer !== null){
    clearInterval(timer);
  }
 timer = setInterval(stopWatch,1000);
}



function watchStop(){
  clearInterval(timer);
}

function watchReset(){
  [seconds, minutes, hours] = [0, 0, 0];
  displayTime.textContent = "00:00:00";
}

startBtn.addEventListener("click", ()=>{
  watchStart()
});

stopBtn.addEventListener("click", ()=>{
watchStop();
})

resetBtn.addEventListener("click", ()=>{
watchReset();
})