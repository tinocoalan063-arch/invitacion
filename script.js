const target = new Date("2026-08-22T15:00:00").getTime();

function update(){
  const now = new Date().getTime();
  const diff = target - now;

  document.getElementById("days").innerText = Math.floor(diff/(1000*60*60*24));
  document.getElementById("hours").innerText = Math.floor(diff%(1000*60*60*24)/(1000*60*60));
  document.getElementById("minutes").innerText = Math.floor(diff%(1000*60*60)/(1000*60));
  document.getElementById("seconds").innerText = Math.floor(diff%(1000*60)/1000);
}

setInterval(update,1000);
update();

function map(){
  window.open("https://maps.google.com");
}